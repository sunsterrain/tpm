import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { SearchInput } from "../ui/SearchInput.jsx";
import { LinguiReact, SearchInputApi, LabeledCheckboxApi } from "../Models.jsx";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function ModelsOpenrouterSearchInputView({
  models,
  selectedOrModels,
  setSelectedOrModels
}) {
  let {
      _: i
    } = (0, LinguiReact.z)(),
    [d, r] = (0, React.useState)(""),
    n = (0, React.useMemo)(() => "" === d ? models : models.filter(e => e?.title?.toLowerCase().includes(d.toLowerCase()) || e?.modelID?.toLowerCase().includes(d.toLowerCase())), [models, d]),
    u = n.length > 0 && n.every(e => selectedOrModels.includes(e));
  return <div className={"w-full flex flex-col gap-3"}>
      {[<SearchInput data-element-id={"models-openrouter-search-input"} placeholder={i({
      id: "cxgWdM"
    })} value={d} onChange={e => r(e.target.value)} />, <div className={"text-xs text-slate-600 dark:text-slate-400"}>
          {<LinguiReact.O id={"_-P8vA"} values={{
        0: n.length,
        1: models.length
      }} />}
        </div>, <div className={"w-full text-sm max-h-[400px] overflow-auto custom-scrollbar rounded-xl border border-slate-200 dark:border-white/10"}>
          {<table className={"min-w-full bg-white dark:bg-slate-800"}>
              {[<thead className={"bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white sticky top-0"}>
                  {<tr>
                      {[<th className={"py-2 px-4 text-start font-semibold"}>
                          {<LabeledCheckbox data-element-id={"models-openrouter-select-all-checkbox"} checked={u} onChange={e => {
                e.target.checked ? setSelectedOrModels(n) : setSelectedOrModels([]);
              }} />}
                        </th>, <th className={"py-2 px-4 text-start font-semibold"}>
                          {<LinguiReact.O id={"6YtxFj"} />}
                        </th>, <th className={"py-2 px-4 text-start font-semibold"}>
                          {<LinguiReact.O id={"wmnTZp"} />}
                        </th>, <th className={"py-2 px-4 text-start font-semibold"}>
                          {<LinguiReact.O id={"a7u1N9"} />}
                        </th>]}
                    </tr>}
                </thead>, <tbody className={"overflow-y-auto"}>
                  {n.length > 0 ? n.map(e => <tr data-element-id={"models-openrouter-model-item"} data-element-key={e.modelID} className={"border-b border-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 dark:border-slate-600"} key={e.modelID}>
                        {[<td className={"py-2 px-4"}>
                            {<LabeledCheckbox data-element-id={"models-openrouter-model-checkbox"} checked={selectedOrModels.includes(e)} onChange={t => {
                t.target.checked ? setSelectedOrModels([...selectedOrModels, e]) : setSelectedOrModels(selectedOrModels.filter(t => t !== e));
              }} />}
                          </td>, <td className={"py-2 px-4"}>
                            {[<div className={"font-medium text-slate-900 dark:text-white"}>
                                {e.title}
                              </div>, <div className={"text-xs text-slate-500 dark:text-slate-400"}>
                                {e.modelID}
                              </div>]}
                          </td>, <td className={"py-2 px-4 text-sm text-slate-700 dark:text-slate-300"}>
                            {<div>
                                {(e.contextLength || 0).toLocaleString()}
                              </div>}
                          </td>, <td className={"py-2 px-4 text-sm whitespace-nowrap text-slate-700 dark:text-slate-300"}>
                            {e.pricePerMillionTokens ? 0 === e.pricePerMillionTokens.prompt && 0 === e.pricePerMillionTokens.completion ? <LinguiReact.O id={"2POOFK"} /> : <ReactJsxRuntime.Fragment>
                                  {[<p>
                                      {["$", e.pricePerMillionTokens.prompt.toLocaleString(), " ", <LinguiReact.O id={"JpDzEJ"} />]}
                                    </p>, <p>
                                      {["$", e.pricePerMillionTokens.completion.toLocaleString(), " ", <LinguiReact.O id={"eUWcyZ"} />]}
                                    </p>]}
                                </ReactJsxRuntime.Fragment> : <LinguiReact.O id={"5ELsGs"} />}
                          </td>]}
                      </tr>) : d ? <tr>
                      {<td colSpan={4} className={"p-4 text-slate-600 dark:text-slate-400 text-center"}>
                          {<LinguiReact.O id={"EjHlKW"} values={{
                query: d
              }} />}
                        </td>}
                    </tr> : <tr>
                      {<td colSpan={4} className={"p-4 text-slate-600 dark:text-slate-400 text-center"}>
                          {<LinguiReact.O id={"1xVZkL"} />}
                        </td>}
                    </tr>}
                </tbody>]}
            </table>}
        </div>]}
    </div>;
}
