import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import type { Model, PluginFunction } from "../../../../shared/types";
import {
  buildToolboxPayload,
  estimateExecutionPayloadLength,
  getMaxInlinePayloadLength,
  assertInlineContentFits,
} from "../../../plugins/ToolboxPayloads.ts";
import { formatExecutionError } from "../../../plugins/toolbox/formatExecutionError.ts";
import {
  describeToolboxSession,
  wrapToolboxSession,
  TOOLBOX_PLUGIN,
  joinTextsWithinBudget,
} from "../../../plugins/Toolbox.ts";
import { BLOCK_SOURCE } from "../../../../services/storage/chatStorageHelpers.ts";

export async function toolboxHandler(
  this: ModelResponseGenerator,
  {
    callID,
    params,
    modelInfo,
    targetPluginFunction,
  }: {
    callID: string;
    params: Record<string, any>;
    modelInfo: Model;
    targetPluginFunction: PluginFunction;
  },
) {
  let inputParams;
  let handleFunctionNameParamsResult;
  let describeToolboxSessionResult;
  try {
    inputParams = typeof params == "string" ? JSON.parse(params) : params;
    if (typeof inputParams?.code != "string" || !inputParams.code.trim())
      throw Error("Toolbox requires a non-empty code string.");
    if (
      inputParams.session_id !== undefined &&
      (typeof inputParams.session_id != "string" || !inputParams.session_id)
    )
      throw Error("session_id must be a non-empty string.");
    if (!this.pluginRunner?.runPlugin) throw Error("Toolbox is unavailable in this environment.");
    if (
      inputParams.attachmentIDs !== undefined &&
      (!Array.isArray(inputParams.attachmentIDs) ||
        inputParams.attachmentIDs.some(
          (attachmentID: string) => typeof attachmentID != "string" || !attachmentID,
        ))
    )
      throw Error("attachmentIDs must be an array of attachment IDs.");
    const pluginSettingValues = await this.getPluginSettingValuesByUUID?.(TOOLBOX_PLUGIN.uuid);
    handleFunctionNameParamsResult = await buildToolboxPayload({
      functionName: targetPluginFunction.openaiSpec!.name,
      params: inputParams,
    });
    const { libraries } = handleFunctionNameParamsResult;
    const estimatedExecutionPayloadLength = estimateExecutionPayloadLength(
      handleFunctionNameParamsResult,
    );
    const maxInlinePayloadLength = getMaxInlinePayloadLength({
      runsOnServer: false,
    });
    const attachments = await this._resolveAttachmentParamsForPlugin({
      parameters: targetPluginFunction.openaiSpec!.parameters,
      params: inputParams,
      inlineContent: true,
      validateInlineContentLength: (attachmentsLength: number) =>
        assertInlineContentFits({
          attachmentsLength,
          executionLength: estimatedExecutionPayloadLength,
          maxRequestLength: maxInlinePayloadLength,
        }),
    });
    const runResult = await this.pluginRunner.runPlugin({
      id: callID,
      name: targetPluginFunction.openaiSpec!.name,
      code: handleFunctionNameParamsResult.code,
      params: JSON.stringify(handleFunctionNameParamsResult.params),
      userSettings: {},
      libraries,
      authorizedResources: {
        attachments,
        libraryCode: libraries.map(({ code }) => code).join("\n;\n"),
        libraryEntries: libraries.map(({ name, hash, code }) => ({
          name,
          hash,
          length: code.length,
        })),
      },
      session: {
        id: inputParams.session_id,
        runtime: handleFunctionNameParamsResult.language,
      },
      networkAccess: pluginSettingValues?.networkAccess === "Enabled",
      timeout: this.pluginExecutionTimeout,
    });
    describeToolboxSessionResult = describeToolboxSession({
      session: runResult?.session,
      response: runResult?.response,
      language: handleFunctionNameParamsResult.language,
    });
    if (runResult?.error)
      throw (
        runResult.errorDetails || {
          name: runResult.error.name || "Error",
          message: runResult.error.message || String(runResult.error),
        }
      );
    if (runResult?.response?.error) throw runResult.response.error;
    if (!Array.isArray(runResult?.response?.content))
      throw Error("Toolbox returned invalid content.");
    const items = await this._processToolContentBlocks({
      content: joinTextsWithinBudget(runResult.response.content),
      callID,
      pluginItem: TOOLBOX_PLUGIN,
      source: {
        kind: BLOCK_SOURCE.ASSISTANT_OUTPUT,
        model: modelInfo?.id,
      },
    });
    if (describeToolboxSessionResult) {
      items.push({
        type: "text",
        text: wrapToolboxSession(describeToolboxSessionResult),
      });
    }
    const files: any[] = [];
    return this._toolMessage({
      name: targetPluginFunction.openaiSpec!.name,
      callID,
      content: items,
      pluginUUID: TOOLBOX_PLUGIN.uuid,
      pluginResponse: {
        type: "respond_to_ai",
        inputParams,
        ...(files.length
          ? {
              files,
            }
          : {}),
      },
    });
  } catch (error) {
    let ErrorCodeViewResult = await formatExecutionError({
      error,
      code: inputParams?.code,
      language: handleFunctionNameParamsResult?.language,
    });
    if (describeToolboxSessionResult) {
      ErrorCodeViewResult += `

${wrapToolboxSession(describeToolboxSessionResult)}`;
    }
    return this._toolErrorMessage({
      name: targetPluginFunction.openaiSpec!.name,
      callID,
      message: ErrorCodeViewResult,
      pluginUUID: TOOLBOX_PLUGIN.uuid,
    });
  }
}
