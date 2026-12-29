/** Choices of the output settings dialog. `value` is what gets sent to the model. */

export const OUTPUT_TONES = [
  { value: "Authoritative", label: { id: "Authoritative" } },
  { value: "Clinical", label: { id: "Clinical" } },
  { value: "Cold", label: { id: "Cold" } },
  { value: "Confident", label: { id: "Confident" } },
  { value: "Cynical", label: { id: "Cynical" } },
  { value: "Emotional", label: { id: "Emotional" } },
  { value: "Empathetic", label: { id: "Empathetic" } },
  { value: "Formal", label: { id: "Formal" } },
  { value: "Friendly", label: { id: "Friendly" } },
  { value: "Humorous", label: { id: "Humorous" } },
  { value: "Informal", label: { id: "Informal" } },
  { value: "Ironic", label: { id: "Ironic" } },
  { value: "Optimistic", label: { id: "Optimistic" } },
  { value: "Pessimistic", label: { id: "Pessimistic" } },
  { value: "Playful", label: { id: "Playful" } },
  { value: "Sarcastic", label: { id: "Sarcastic" } },
  { value: "Serious", label: { id: "Serious" } },
  { value: "Sympathetic", label: { id: "Sympathetic" } },
  { value: "Tentative", label: { id: "Tentative" } },
  { value: "Warm", label: { id: "Warm" } },
];

export const WRITING_STYLES = [
  { value: "Academic", label: { id: "Academic" } },
  { value: "Analytical", label: { id: "Analytical" } },
  { value: "Argumentative", label: { id: "Argumentative" } },
  { value: "Conversational", label: { id: "Conversational" } },
  { value: "Creative", label: { id: "Creative" } },
  { value: "Critical", label: { id: "Critical" } },
  { value: "Descriptive", label: { id: "Descriptive" } },
  { value: "Epigrammatic", label: { id: "Epigrammatic" } },
  { value: "Epistolary", label: { id: "Epistolary" } },
  { value: "Expository", label: { id: "Expository" } },
  { value: "Informative", label: { id: "Informative" } },
  { value: "Instructive", label: { id: "Instructive" } },
  { value: "Journalistic", label: { id: "Journalistic" } },
  { value: "Metaphorical", label: { id: "Metaphorical" } },
  { value: "Narrative", label: { id: "Narrative" } },
  { value: "Persuasive", label: { id: "Persuasive" } },
  { value: "Poetic", label: { id: "Poetic" } },
  { value: "Satirical", label: { id: "Satirical" } },
  { value: "Technical", label: { id: "Technical" } },
];

/** Formats are sent as an instruction in the user's language, so `instruction` is translated too. */
export const OUTPUT_FORMATS = [
  {
    instruction: { id: "Answer as concise as possible" },
    label: { id: "Concise" },
  },
  {
    instruction: { id: "Think step-by-step" },
    label: { id: "Step-by-step" },
  },
  {
    instruction: { id: "Answer in painstakingly detail" },
    label: { id: "Extreme Detail" },
  },
  { instruction: { id: "Explain like I'm five" }, label: { id: "ELI5" } },
  {
    instruction: { id: "Answer in Essay format" },
    label: { id: "Essay" },
  },
  {
    instruction: { id: "Answer in Report format" },
    label: { id: "Report" },
  },
  {
    instruction: { id: "Answer in Summary format" },
    label: { id: "Summary" },
  },
  {
    instruction: { id: "Answer in Table format" },
    label: { id: "Table" },
  },
  { instruction: { id: "Answer in FAQ format" }, label: { id: "FAQ" } },
  {
    instruction: { id: "Answer in Listicle format" },
    label: { id: "Listicle" },
  },
  {
    instruction: { id: "Answer in Interview format" },
    label: { id: "Interview" },
  },
  {
    instruction: { id: "Answer in Review format" },
    label: { id: "Review" },
  },
  { instruction: { id: "Answer in News format" }, label: { id: "News" } },
  {
    instruction: { id: "Answer in Opinion format" },
    label: { id: "Opinion" },
  },
  {
    instruction: { id: "Answer in Tutorial format" },
    label: { id: "Tutorial" },
  },
  {
    instruction: { id: "Answer in Case Study format" },
    label: { id: "Case Study" },
  },
  {
    instruction: { id: "Answer in Profile format" },
    label: { id: "Profile" },
  },
  { instruction: { id: "Answer in Blog format" }, label: { id: "Blog" } },
  { instruction: { id: "Answer in Poem format" }, label: { id: "Poem" } },
  {
    instruction: { id: "Answer in Script format" },
    label: { id: "Script" },
  },
  {
    instruction: { id: "Answer in Whitepaper format" },
    label: { id: "Whitepaper" },
  },
  {
    instruction: { id: "Answer in eBook format" },
    label: { id: "eBook" },
  },
  {
    instruction: { id: "Answer in Press Release format" },
    label: { id: "Press Release" },
  },
  {
    instruction: { id: "Answer in Infographic format" },
    label: { id: "Infographic" },
  },
  {
    instruction: { id: "Answer in Webinar format" },
    label: { id: "Webinar" },
  },
  {
    instruction: { id: "Answer in Podcast Script format" },
    label: { id: "Podcast Script" },
  },
  {
    instruction: { id: "Answer in Email Campaign format" },
    label: { id: "Email Campaign" },
  },
  {
    instruction: { id: "Answer in Social Media Post format" },
    label: { id: "Social Media Post" },
  },
  {
    instruction: { id: "Answer in Proposal format" },
    label: { id: "Proposal" },
  },
  {
    instruction: { id: "Answer in Brochure format" },
    label: { id: "Brochure" },
  },
  {
    instruction: { id: "Answer in Newsletter format" },
    label: { id: "Newsletter" },
  },
  {
    instruction: { id: "Answer in Presentation format" },
    label: { id: "Presentation" },
  },
  {
    instruction: { id: "Answer in Product Description format" },
    label: { id: "Product Description" },
  },
  {
    instruction: { id: "Answer in Research Paper format" },
    label: { id: "Research Paper" },
  },
  {
    instruction: { id: "Answer in Speech format" },
    label: { id: "Speech" },
  },
  { instruction: { id: "Answer in Memo format" }, label: { id: "Memo" } },
  {
    instruction: { id: "Answer in Policy Document format" },
    label: { id: "Policy Document" },
  },
  {
    instruction: { id: "Answer in User Guide format" },
    label: { id: "User Guide" },
  },
  {
    instruction: { id: "Answer in Technical Documentation format" },
    label: { id: "Technical Documentation" },
  },
  { instruction: { id: "Answer in Q&A format" }, label: { id: "Q&A" } },
];
