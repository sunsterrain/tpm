/** Choices of the output settings dialog. `value` is what gets sent to the model. */

export const OUTPUT_TONES = [
  { value: "Authoritative", label: { id: "M9-N8T" /* Authoritative */ } },
  { value: "Clinical", label: { id: "7Zfhs6" /* Clinical */ } },
  { value: "Cold", label: { id: "56QffO" /* Cold */ } },
  { value: "Confident", label: { id: "zNPkaU" /* Confident */ } },
  { value: "Cynical", label: { id: "6eagIY" /* Cynical */ } },
  { value: "Emotional", label: { id: "xCCCRp" /* Emotional */ } },
  { value: "Empathetic", label: { id: "rzMql_" /* Empathetic */ } },
  { value: "Formal", label: { id: "BbNHZY" /* Formal */ } },
  { value: "Friendly", label: { id: "Gq7H1m" /* Friendly */ } },
  { value: "Humorous", label: { id: "4Nl9R0" /* Humorous */ } },
  { value: "Informal", label: { id: "n668ni" /* Informal */ } },
  { value: "Ironic", label: { id: "127v3Z" /* Ironic */ } },
  { value: "Optimistic", label: { id: "rnF-lT" /* Optimistic */ } },
  { value: "Pessimistic", label: { id: "Dc1wVa" /* Pessimistic */ } },
  { value: "Playful", label: { id: "jzYyPY" /* Playful */ } },
  { value: "Sarcastic", label: { id: "K6tmBZ" /* Sarcastic */ } },
  { value: "Serious", label: { id: "OI539Y" /* Serious */ } },
  { value: "Sympathetic", label: { id: "XerTC6" /* Sympathetic */ } },
  { value: "Tentative", label: { id: "3WYP3r" /* Tentative */ } },
  { value: "Warm", label: { id: "Wtu1aS" /* Warm */ } },
];

export const WRITING_STYLES = [
  { value: "Academic", label: { id: "ChasOQ" /* Academic */ } },
  { value: "Analytical", label: { id: "-Bu_ke" /* Analytical */ } },
  { value: "Argumentative", label: { id: "JeWEj-" /* Argumentative */ } },
  { value: "Conversational", label: { id: "hzExWo" /* Conversational */ } },
  { value: "Creative", label: { id: "0xD_Jm" /* Creative */ } },
  { value: "Critical", label: { id: "J5nbej" /* Critical */ } },
  { value: "Descriptive", label: { id: "42aQMm" /* Descriptive */ } },
  { value: "Epigrammatic", label: { id: "npLws9" /* Epigrammatic */ } },
  { value: "Epistolary", label: { id: "QhCUtA" /* Epistolary */ } },
  { value: "Expository", label: { id: "MHwMyE" /* Expository */ } },
  { value: "Informative", label: { id: "xazJTP" /* Informative */ } },
  { value: "Instructive", label: { id: "2oyZ_L" /* Instructive */ } },
  { value: "Journalistic", label: { id: "lulNQ0" /* Journalistic */ } },
  { value: "Metaphorical", label: { id: "Uo2nri" /* Metaphorical */ } },
  { value: "Narrative", label: { id: "Sn9236" /* Narrative */ } },
  { value: "Persuasive", label: { id: "jAz6__" /* Persuasive */ } },
  { value: "Poetic", label: { id: "mcGYQP" /* Poetic */ } },
  { value: "Satirical", label: { id: "4uPDxA" /* Satirical */ } },
  { value: "Technical", label: { id: "wanXT9" /* Technical */ } },
];

/** Formats are sent as an instruction in the user's language, so `instruction` is translated too. */
export const OUTPUT_FORMATS = [
  {
    instruction: { id: "2s9w88" /* Answer as concise as possible */ },
    label: { id: "AzFAXz" /* Concise */ },
  },
  {
    instruction: { id: "CGYYZ_" /* Think step-by-step */ },
    label: { id: "R1H72g" /* Step-by-step */ },
  },
  {
    instruction: { id: "iaWE1y" /* Answer in painstakingly detail */ },
    label: { id: "VfpfOY" /* Extreme Detail */ },
  },
  { instruction: { id: "TqoOrQ" /* Explain like I'm five */ }, label: { id: "0GJN1u" /* ELI5 */ } },
  {
    instruction: { id: "QdS-ah" /* Answer in Essay format */ },
    label: { id: "uh-FNs" /* Essay */ },
  },
  {
    instruction: { id: "4NCF_2" /* Answer in Report format */ },
    label: { id: "gjpdaf" /* Report */ },
  },
  {
    instruction: { id: "aRLf6W" /* Answer in Summary format */ },
    label: { id: "dXoieq" /* Summary */ },
  },
  {
    instruction: { id: "BgxwOT" /* Answer in Table format */ },
    label: { id: "4hJhzz" /* Table */ },
  },
  { instruction: { id: "uK5lNr" /* Answer in FAQ format */ }, label: { id: "_lDBHm" /* FAQ */ } },
  {
    instruction: { id: "ZtDtia" /* Answer in Listicle format */ },
    label: { id: "UBSiBT" /* Listicle */ },
  },
  {
    instruction: { id: "IBOZK1" /* Answer in Interview format */ },
    label: { id: "umwQp0" /* Interview */ },
  },
  {
    instruction: { id: "VYCzS4" /* Answer in Review format */ },
    label: { id: "5k0NLb" /* Review */ },
  },
  { instruction: { id: "CbfT1F" /* Answer in News format */ }, label: { id: "qdyV_M" /* News */ } },
  {
    instruction: { id: "0NE_hu" /* Answer in Opinion format */ },
    label: { id: "2tVhma" /* Opinion */ },
  },
  {
    instruction: { id: "pd07qc" /* Answer in Tutorial format */ },
    label: { id: "T7w4KT" /* Tutorial */ },
  },
  {
    instruction: { id: "FLWul7" /* Answer in Case Study format */ },
    label: { id: "g6Qo8V" /* Case Study */ },
  },
  {
    instruction: { id: "jnWaqI" /* Answer in Profile format */ },
    label: { id: "vERlcd" /* Profile */ },
  },
  { instruction: { id: "Q973qV" /* Answer in Blog format */ }, label: { id: "astDB-" /* Blog */ } },
  { instruction: { id: "iAYeUy" /* Answer in Poem format */ }, label: { id: "HkrWZH" /* Poem */ } },
  {
    instruction: { id: "sh_MHB" /* Answer in Script format */ },
    label: { id: "Zi7dyz" /* Script */ },
  },
  {
    instruction: { id: "9Mjf1u" /* Answer in Whitepaper format */ },
    label: { id: "vkJWU0" /* Whitepaper */ },
  },
  {
    instruction: { id: "DukIlz" /* Answer in eBook format */ },
    label: { id: "-WvWWW" /* eBook */ },
  },
  {
    instruction: { id: "kWCukR" /* Answer in Press Release format */ },
    label: { id: "uy5i6n" /* Press Release */ },
  },
  {
    instruction: { id: "jvU_at" /* Answer in Infographic format */ },
    label: { id: "uSFHsO" /* Infographic */ },
  },
  {
    instruction: { id: "FAYtw_" /* Answer in Webinar format */ },
    label: { id: "rxEvnk" /* Webinar */ },
  },
  {
    instruction: { id: "lHgh9B" /* Answer in Podcast Script format */ },
    label: { id: "TsPLF1" /* Podcast Script */ },
  },
  {
    instruction: { id: "5LhHEt" /* Answer in Email Campaign format */ },
    label: { id: "poDAye" /* Email Campaign */ },
  },
  {
    instruction: { id: "x1WQ8C" /* Answer in Social Media Post format */ },
    label: { id: "Kmbi2z" /* Social Media Post */ },
  },
  {
    instruction: { id: "tko26I" /* Answer in Proposal format */ },
    label: { id: "qcybNQ" /* Proposal */ },
  },
  {
    instruction: { id: "vcFcLH" /* Answer in Brochure format */ },
    label: { id: "z2gcLy" /* Brochure */ },
  },
  {
    instruction: { id: "K-YMKx" /* Answer in Newsletter format */ },
    label: { id: "5ACX4z" /* Newsletter */ },
  },
  {
    instruction: { id: "5-tfGx" /* Answer in Presentation format */ },
    label: { id: "FOoDGS" /* Presentation */ },
  },
  {
    instruction: { id: "NVybHC" /* Answer in Product Description format */ },
    label: { id: "me35xG" /* Product Description */ },
  },
  {
    instruction: { id: "O91zzn" /* Answer in Research Paper format */ },
    label: { id: "RIssSO" /* Research Paper */ },
  },
  {
    instruction: { id: "3Bd6y5" /* Answer in Speech format */ },
    label: { id: "8BnJo9" /* Speech */ },
  },
  { instruction: { id: "I7V64k" /* Answer in Memo format */ }, label: { id: "Kbwvno" /* Memo */ } },
  {
    instruction: { id: "2BJ8_W" /* Answer in Policy Document format */ },
    label: { id: "lXk_9o" /* Policy Document */ },
  },
  {
    instruction: { id: "KQ5YyF" /* Answer in User Guide format */ },
    label: { id: "Roaswv" /* User Guide */ },
  },
  {
    instruction: { id: "6IjH1R" /* Answer in Technical Documentation format */ },
    label: { id: "8RB-0b" /* Technical Documentation */ },
  },
  { instruction: { id: "M3LgmF" /* Answer in Q&A format */ }, label: { id: "z2HsPn" /* Q&A */ } },
];
