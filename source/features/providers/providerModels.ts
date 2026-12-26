import OpenRouterModels from "../models/catalog/OpenRouterModels.ts";
import XaiModels from "../models/catalog/XaiModels.ts";
import DeepSeekModels from "../models/catalog/DeepSeekModels.ts";
import MistralModels from "../models/catalog/MistralModels.ts";
import MoonshotModels from "../models/catalog/MoonshotModels.ts";
import ZaiModels from "../models/catalog/ZaiModels.ts";
import GroqModels from "../models/catalog/GroqModels.ts";
import PerplexityModels from "../models/catalog/PerplexityModels.ts";
import FireworksModels from "../models/catalog/FireworksModels.ts";
import DeepInfraModels from "../models/catalog/DeepInfraModels.ts";
import VercelGatewayModels from "../models/catalog/VercelGatewayModels.ts";
import ChutesModels from "../models/catalog/ChutesModels.ts";
import AlibabaCloudModels from "../models/catalog/AlibabaCloudModels.ts";
import OllamaCloudModels from "../models/catalog/OllamaCloudModels.ts";
import OpenCodeGoModels from "../models/catalog/OpenCodeGoModels.ts";
import MiniMaxModels from "../models/catalog/MiniMaxModels.ts";
import XiaomiModels from "../models/catalog/XiaomiModels.ts";
import NovitaModels from "../models/catalog/NovitaModels.ts";
import SakanaModels from "../models/catalog/SakanaModels.ts";
import MetaModels from "../models/catalog/MetaModels.ts";
import AmazonBedrockModels from "../models/catalog/AmazonBedrockModels.ts";

export const providerModels = (OpenRouterModels as any[]).concat(
  XaiModels,
  DeepSeekModels,
  MistralModels,
  MoonshotModels,
  ZaiModels,
  GroqModels,
  PerplexityModels,
  FireworksModels,
  DeepInfraModels,
  VercelGatewayModels,
  ChutesModels,
  AlibabaCloudModels,
  OllamaCloudModels,
  OpenCodeGoModels,
  MiniMaxModels,
  XiaomiModels,
  NovitaModels,
  SakanaModels,
  MetaModels,
  AmazonBedrockModels,
);
