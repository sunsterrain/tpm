import "../../ModelResponse.jsx";
import {
  handleFunctionNameParams,
  estimateExecutionPayloadLength,
  getMaxInlinePayloadLength,
  assertInlineContentFits,
} from "../../ToolboxPayloads.jsx";
import {
  describeToolboxSession,
  Toolbox_W,
  wrapToolboxSession,
  ErrorCodeView,
  TOOLBOX_PLUGIN,
} from "../../Toolbox.jsx";
import { BLOCK_SOURCE } from "../../ChatStorage.jsx";
export async function toolboxHandler({
  callID,
  params,
  modelInfo,
  targetPluginFunction,
}) {
  let params2;
  let handleFunctionNameParamsResult;
  let describeToolboxSessionResult;
  try {
    params2 = typeof params == "string" ? JSON.parse(params) : params;
    if (typeof params2?.code != "string" || !params2.code.trim())
      throw Error("Toolbox requires a non-empty code string.");
    if (
      params2.session_id !== undefined &&
      (typeof params2.session_id != "string" || !params2.session_id)
    )
      throw Error("session_id must be a non-empty string.");
    if (!this.pluginRunner?.runPlugin)
      throw Error("Toolbox is unavailable in this environment.");
    if (
      params2.attachmentIDs !== undefined &&
      (!Array.isArray(params2.attachmentIDs) ||
        params2.attachmentIDs.some(
          (attachmentID) => typeof attachmentID != "string" || !attachmentID,
        ))
    )
      throw Error("attachmentIDs must be an array of attachment IDs.");
    const pluginSettingValues = await this.getPluginSettingValuesByUUID?.(
      TOOLBOX_PLUGIN.uuid,
    );
    handleFunctionNameParamsResult = await handleFunctionNameParams({
      functionName: targetPluginFunction.openaiSpec.name,
      params: params2,
    });
    const { libraries } = handleFunctionNameParamsResult;
    const estimateExecutionPayloadLengthResult = estimateExecutionPayloadLength(
      handleFunctionNameParamsResult,
    );
    const maxInlinePayloadLength = getMaxInlinePayloadLength({
      runsOnServer: false,
    });
    const attachments = await this._resolveAttachmentParamsForPlugin({
      parameters: targetPluginFunction.openaiSpec.parameters,
      params: params2,
      inlineContent: true,
      validateInlineContentLength: (attachmentsLength) =>
        assertInlineContentFits({
          attachmentsLength,
          executionLength: estimateExecutionPayloadLengthResult,
          maxRequestLength: maxInlinePayloadLength,
        }),
    });
    const _ = await this.pluginRunner.runPlugin({
      id: callID,
      name: targetPluginFunction.openaiSpec.name,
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
        id: params2.session_id,
        runtime: handleFunctionNameParamsResult.language,
      },
      networkAccess: pluginSettingValues?.networkAccess === "Enabled",
      timeout: this.pluginExecutionTimeout,
    });
    describeToolboxSessionResult = describeToolboxSession({
      session: _?.session,
      response: _?.response,
      language: handleFunctionNameParamsResult.language,
    });
    if (_?.error)
      throw (
        _.errorDetails || {
          name: _.error.name || "Error",
          message: _.error.message || String(_.error),
        }
      );
    if (_?.response?.error) throw _.response.error;
    if (!Array.isArray(_?.response?.content))
      throw Error("Toolbox returned invalid content.");
    const items = await this._processToolContentBlocks({
      content: Toolbox_W(_.response.content),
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
    const files = [];
    return this._toolMessage({
      name: targetPluginFunction.openaiSpec.name,
      callID,
      content: items,
      pluginUUID: TOOLBOX_PLUGIN.uuid,
      pluginResponse: {
        type: "respond_to_ai",
        inputParams: params2,
        ...(files.length
          ? {
              files,
            }
          : {}),
      },
    });
  } catch (error) {
    let ErrorCodeViewResult = await ErrorCodeView({
      error,
      code: params2?.code,
      language: handleFunctionNameParamsResult?.language,
    });
    if (describeToolboxSessionResult) {
      ErrorCodeViewResult += `

${wrapToolboxSession(describeToolboxSessionResult)}`;
    }
    return this._toolErrorMessage({
      name: targetPluginFunction.openaiSpec.name,
      callID,
      message: ErrorCodeViewResult,
      pluginUUID: TOOLBOX_PLUGIN.uuid,
    });
  }
}
