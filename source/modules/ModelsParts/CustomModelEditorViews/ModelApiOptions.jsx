import { SecretInput } from "../../ui/SecretInput.jsx";
import { P, LinguiReact, D, UuidUtilitiesApi, T, ReactIconsLargeSolidPackApi, SecretInputApi } from "../../Models.jsx";
export function renderModelApiOptions({
  eg,
  eM,
  eI,
  ef,
  tc,
  ti,
  locked,
  showClaudeBedrockOption,
  G,
  ec,
  ep,
  eC,
  Z,
  eO
}) {
  return <div className={"space-y-5"}>
                        {[<div>
                            {[<label className={P}>
                                {[<LinguiReact.O id={"KHn76P"} />, " ", <span className={"text-red-500"}>{"*"}</span>]}
                              </label>, <select data-element-id={"custom-model-api-type-select"} className={D} value={eg} onChange={e => {
        let value = e.target.value;
        "bedrock-claude" === value && (eM("aws-credentials"), eI([{
          id: (0, UuidUtilitiesApi.f)(),
          key: "awsAccessKey",
          value: ""
        }, {
          id: (0, UuidUtilitiesApi.f)(),
          key: "awsSecretKey",
          value: ""
        }, {
          id: (0, UuidUtilitiesApi.f)(),
          key: "awsRegion",
          value: ""
        }])), "gemini" === value && (eM("api-key-header"), eI([{
          id: (0, UuidUtilitiesApi.f)(),
          key: "apiKey",
          value: ""
        }])), ef(value), tc(ti(value));
      }} disabled={locked} required={true}>
                                {[<option value={"openai"}>
                                    {"OpenAI Chat Completions API"}
                                  </option>, <option value={"openai-response-api"}>
                                    {"OpenAI Responses API"}
                                  </option>, <option value={"claude"}>
                                    {"Claude Messages API"}
                                  </option>, showClaudeBedrockOption ? <option value={"bedrock-claude"}>
                                      {"Claude via Bedrock"}
                                    </option> : null, <option value={"gemini"}>
                                    {"Gemini API"}
                                  </option>]}
                              </select>]}
                          </div>, "bedrock-claude" !== eg ? <div>
                              {[<label className={P}>
                                  {[<LinguiReact.O id={"T3juzf"} />, " ", <span className={"text-red-500"}>
                                      {"*"}
                                    </span>]}
                                </label>, <input data-element-id={"custom-model-endpoint-input"} dir={"ltr"} type={"text"} placeholder={G("gemini" === eg ? "https://generativelanguage.googleapis.com/v1beta/models" : "http://localhost:8080/v1/completions")} className={D} value={ec} autoComplete={"off"} onChange={e => ep(e.target.value)} disabled={locked} required={true} />, T[eg] ? <div className={"mt-2 flex items-start gap-1.5 text-xs text-gray-500 dark:text-gray-400"}>
                                    {[<ReactIconsLargeSolidPackApi.Z className={"h-3.5 w-3.5 mt-[1px] flex-shrink-0"} />, <p className={"break-all"}>
                                        {<LinguiReact.O id={"nE7Ohu"} values={{
            0: T[eg]
          }} />}
                                      </p>]}
                                  </div> : null]}
                            </div> : null, <div>
                            {[<label className={P}>
                                {<LinguiReact.O id={"K8IGKf"} />}
                              </label>, <select data-element-id={"custom-model-auth-type-select"} className={D} value={eC} onChange={e => {
        let value = e.target.value;
        eM(value), "api-key-header" === value ? eI([{
          id: (0, UuidUtilitiesApi.f)(),
          key: "Authorization",
          value: ""
        }]) : "aws-credentials" === value && eI([{
          id: (0, UuidUtilitiesApi.f)(),
          key: "awsAccessKey",
          value: ""
        }, {
          id: (0, UuidUtilitiesApi.f)(),
          key: "awsSecretKey",
          value: ""
        }, {
          id: (0, UuidUtilitiesApi.f)(),
          key: "awsRegion",
          value: ""
        }]);
      }} disabled={locked}>
                                {[<option value={"no-auth"}>
                                    {Z({
            id: "TL52aU"
          })}
                                  </option>, <option value={"api-key-header"}>
                                    {Z({
            id: "X9UlCG"
          })}
                                  </option>, <option value={"aws-credentials"}>
                                    {Z({
            id: "McONsA"
          })}
                                  </option>]}
                              </select>]}
                          </div>, "api-key-header" === eC ? <div className={"grid grid-cols-1 md:grid-cols-2 gap-4"}>
                              {[<div>
                                  {[<label className={P}>
                                      {<LinguiReact.O id={"F6Go3M"} />}
                                    </label>, <input dir={"ltr"} data-element-id={"custom-model-auth-header-key-input"} type={"text"} placeholder={G("Authorization")} className={D} value={eO[0]?.key || ""} onChange={e => {
          let t = [...eO];
          t[0] ? t[0] = {
            ...t[0],
            key: e.target.value
          } : t[0] = {
            id: (0, UuidUtilitiesApi.f)(),
            key: e.target.value,
            value: ""
          }, eI(t);
        }} disabled={locked} />]}
                                </div>, <div>
                                  {[<label className={P}>
                                      {<LinguiReact.O id={"BCL8Ot"} />}
                                    </label>, <SecretInput data-element-id={"custom-model-auth-header-value-input"} placeholder={G("Bearer sk-...")} className={D} value={eO[0]?.value} onChange={e => {
          let t = [...eO];
          t[0] ? t[0] = {
            ...t[0],
            value: e
          } : t[0] = {
            id: (0, UuidUtilitiesApi.f)(),
            key: "Authorization",
            value: e
          }, eI(t);
        }} disabled={locked} />]}
                                </div>]}
                            </div> : null, "aws-credentials" === eC ? <div className={"space-y-4"}>
                              {[<div>
                                  {[<label className={P}>
                                      {<LinguiReact.O id={"J-3vI0"} />}
                                    </label>, <SecretInput data-element-id={"custom-model-aws-access-key-input"} type={"text"} placeholder={G("AKIAIOSFODNN7EXAMPLE")} className={D} value={eO.find(e => "awsAccessKey" === e.key)?.value} onChange={e => {
          eI(eO.map(t => "awsAccessKey" === t.key ? {
            ...t,
            value: e
          } : t));
        }} disabled={locked} />]}
                                </div>, <div>
                                  {[<label className={P}>
                                      {<LinguiReact.O id={"e6pKjo"} />}
                                    </label>, <SecretInput data-element-id={"custom-model-aws-secret-key-input"} placeholder={G("wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY")} className={D} value={eO.find(e => "awsSecretKey" === e.key)?.value} onChange={e => {
          eI(eO.map(t => "awsSecretKey" === t.key ? {
            ...t,
            value: e
          } : t));
        }} disabled={locked} />]}
                                </div>, <div>
                                  {[<label className={P}>
                                      {<LinguiReact.O id={"EcVjJr"} />}
                                    </label>, <SecretInput data-element-id={"custom-model-aws-region-input"} type={"text"} placeholder={G("us-east-1")} className={D} value={eO.find(e => "awsRegion" === e.key)?.value} onChange={e => {
          eI(eO.map(t => "awsRegion" === t.key ? {
            ...t,
            value: e
          } : t));
        }} disabled={locked} />]}
                                </div>]}
                            </div> : null]}
                      </div>;
}
