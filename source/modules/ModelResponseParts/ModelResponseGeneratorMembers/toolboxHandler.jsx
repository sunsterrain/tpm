import { ToolboxSection6Binding } from "../../ModelResponse.jsx";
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
} from "../../Toolbox.jsx";
import { BLOCK_SOURCE } from "../../ChatStorage.jsx";
export async function toolboxHandler({
  callID,
  params,
  modelInfo,
  targetPluginFunction,
}) {
  let value, handleFunctionNameParamsResult, describeToolboxSessionResult;
  try {
    value = typeof params == "string" ? JSON.parse(params) : params;
    if (typeof value?.code != "string" || !value.code.trim())
      throw Error("Toolbox requires a non-empty code string.");
    if (
      value.session_id !== undefined &&
      (typeof value.session_id != "string" || !value.session_id)
    )
      throw Error("session_id must be a non-empty string.");
    if (!this.pluginRunner?.runPlugin)
      throw Error("Toolbox is unavailable in this environment.");
    if (
      value.attachmentIDs !== undefined &&
      (!Array.isArray(value.attachmentIDs) ||
        value.attachmentIDs.some(
          (attachmentID) => typeof attachmentID != "string" || !attachmentID,
        ))
    )
      throw Error("attachmentIDs must be an array of attachment IDs.");
    let value2 = await this.getPluginSettingValuesByUUID?.(
        ToolboxSection6Binding.f.uuid,
      ),
      { libraries } = (handleFunctionNameParamsResult =
        await handleFunctionNameParams({
          functionName: targetPluginFunction.openaiSpec.name,
          params: value,
        })),
      estimateExecutionPayloadLengthResult = estimateExecutionPayloadLength(
        handleFunctionNameParamsResult,
      ),
      maxInlinePayloadLength = getMaxInlinePayloadLength({
        runsOnServer: false,
      }),
      value3 = await this._resolveAttachmentParamsForPlugin({
        parameters: targetPluginFunction.openaiSpec.parameters,
        params: value,
        inlineContent: true,
        validateInlineContentLength: (value4) =>
          assertInlineContentFits({
            attachmentsLength: value4,
            executionLength: estimateExecutionPayloadLengthResult,
            maxRequestLength: maxInlinePayloadLength,
          }),
      }),
      _ = await this.pluginRunner.runPlugin({
        id: callID,
        name: targetPluginFunction.openaiSpec.name,
        code: handleFunctionNameParamsResult.code,
        params: JSON.stringify(handleFunctionNameParamsResult.params),
        userSettings: {},
        libraries,
        authorizedResources: {
          attachments: value3,
          libraryCode: libraries.map(({ code }) => code).join("\n;\n"),
          libraryEntries: libraries.map(({ name, hash, code }) => ({
            name,
            hash,
            length: code.length,
          })),
        },
        session: {
          id: value.session_id,
          runtime: handleFunctionNameParamsResult.language,
        },
        networkAccess: value2?.networkAccess === "Enabled",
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
    let items = await this._processToolContentBlocks({
      content: Toolbox_W(_.response.content),
      callID,
      pluginItem: ToolboxSection6Binding.f,
      source: {
        kind: BLOCK_SOURCE.ASSISTANT_OUTPUT,
        model: modelInfo?.id,
      },
    });
    describeToolboxSessionResult &&
      items.push({
        type: "text",
        text: wrapToolboxSession(describeToolboxSessionResult),
      });
    let items2 = [];
    return this._toolMessage({
      name: targetPluginFunction.openaiSpec.name,
      callID,
      content: items,
      pluginUUID: ToolboxSection6Binding.f.uuid,
      pluginResponse: {
        type: "respond_to_ai",
        inputParams: value,
        ...(items2.length
          ? {
              files: items2,
            }
          : {}),
      },
    });
  } catch (error2) {
    let ErrorCodeViewResult = await ErrorCodeView({
      error: error2,
      code: value?.code,
      language: handleFunctionNameParamsResult?.language,
    });
    describeToolboxSessionResult &&
      (ErrorCodeViewResult += `

${wrapToolboxSession(describeToolboxSessionResult)}`);
    return this._toolErrorMessage({
      name: targetPluginFunction.openaiSpec.name,
      callID,
      message: ErrorCodeViewResult,
      pluginUUID: ToolboxSection6Binding.f.uuid,
    });
  }
}
