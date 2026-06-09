/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Venture {
  id: string;
  name: string;
  description: string;
  phase: 'Ideation' | 'Validation' | 'Blueprint' | 'Team Build' | 'Funding';
  level: 'IDEATION' | 'PRE-SEED' | 'SEED' | 'SERIES_A';
  progress: number; // 0 to 100
  marketViability: number; // score
  infrastructureHealth: {
    coreEngine: number;
    aiPipelines: number;
  };
  executiveSummary: string;
  keySignals?: number;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  icon: string; // Lucide icon name
  bgColor: string; // background color class
  borderColor: string;
  textColor: string;
  description: string;
  detailedBio: string;
  status: 'Idle' | 'Live' | 'Analyzing' | 'Synthesizing' | 'Refining';
  currentAction?: string;
  lastActive?: string;
}

export interface TimelineStage {
  id: string;
  name: string;
  icon: string;
  description: string;
  status: 'completed' | 'active' | 'upcoming';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'agent' | 'system';
  agentId?: string; // which agent sent the message
  text: string;
  timestamp: string;
}

export interface BlueprintReport {
  projectName: string;
  pitch: string;
  marketValidation: {
    tam: string;
    targetPersona: string;
    competitors: string[];
    viabilityScore: number;
    riskDisclaimer: string;
  };
  technicalArchitecture: {
    recommendedStack: string[];
    scalingStrategy: string;
    timeline: string;
  };
  investorReadiness: {
    recommendedFunding: string;
    useOfFunds: string[];
    strengths: string[];
  };
}
