export interface GlossaryTerm {
  term: string;
  slug: string;
  definition: string;
}

const t = (term: string, slug: string, definition: string): GlossaryTerm => ({ term, slug, definition });

/** Plain-English definitions. Keep them short enough to read in one glance. */
export const glossary: GlossaryTerm[] = [
  t("AI agent", "ai-agent", "A system that plans a sequence of steps and uses tools, such as a calendar, a database or an API, to complete a task. People set its limits and decide which actions need approval."),
  t("API", "api", "An application programming interface. It is the agreed way one software system asks another for data or asks it to perform an action."),
  t("Chatbot", "chatbot", "A conversational interface. It can follow scripted flows or, more recently, use a language model to understand free-form questions."),
  t("Context window", "context-window", "The amount of text, measured in tokens, that a language model can take into account at one time. Longer documents may need to be split or retrieved in parts."),
  t("Embedding", "embedding", "A list of numbers that represents the meaning of a piece of text, image or other data. Items with similar meaning end up with similar numbers, which makes search by meaning possible."),
  t("Fine-tuning", "fine-tuning", "Further training of an existing model on examples for a particular task or style. It changes how the model behaves, which is not the same as giving it new facts."),
  t("Guardrails", "guardrails", "Rules and checks around an AI system that limit what it may say or do, such as blocking certain topics or requiring a source before an answer is shown."),
  t("Hallucination", "hallucination", "When a model produces an answer that sounds confident but is not supported by its inputs or by facts. Designs that show sources and allow review reduce the risk."),
  t("Human-in-the-loop", "human-in-the-loop", "A design where a person reviews or approves certain AI decisions before they take effect. It is usually reserved for risky, unusual or high-value cases."),
  t("Inference", "inference", "Running a trained model on new input to produce an output. It is the step that happens each time a user interacts with a deployed AI system."),
  t("Knowledge base", "knowledge-base", "A curated collection of documents, policies and facts that an assistant draws on to answer questions. Its quality decides how useful the answers are."),
  t("Large language model (LLM)", "large-language-model", "A model trained on very large amounts of text to predict and generate language. It powers most modern chatbots and writing assistants."),
  t("Latency", "latency", "The delay between a request and the first useful response. For voice and chat products, low latency is what makes a conversation feel natural."),
  t("Machine learning", "machine-learning", "Methods that let a system learn patterns from examples rather than relying only on rules written by hand."),
  t("Model drift", "model-drift", "A gradual fall in a model's accuracy as the real-world data it sees changes over time. Monitoring and periodic review are the usual remedies."),
  t("Prompt", "prompt", "The instructions and input given to a language model. Clear, specific prompts with the right context usually produce more reliable output."),
  t("RAG (retrieval-augmented generation)", "rag", "A method that finds relevant passages in your own documents and gives them to a model, so its answer can be based on, and cite, those passages."),
  t("Speech-to-text", "speech-to-text", "Converting spoken audio into written text. It is the first step in most voice assistants and call-analysis tools."),
  t("Text-to-speech", "text-to-speech", "Turning written text into spoken audio. Modern voices can sound natural and can be chosen to suit a brand or a language."),
  t("Token", "token", "A small unit of text, such as a word, part of a word or a punctuation mark, that a language model reads and writes. Usage and cost are often measured in tokens."),
  t("Training data", "training-data", "The examples used to teach a model. Their quality, coverage and permission to use shape what the model learns and where it fails."),
  t("Vector database", "vector-database", "A database built to store embeddings and quickly find the items whose meaning is closest to a query."),
  t("Webhook", "webhook", "A message that one system sends automatically to another when an event happens, such as a new order or a received message."),
  t("Workflow automation", "workflow-automation", "Connecting the steps of a process across applications so routine work runs automatically, with unusual cases passed to a person."),
];
