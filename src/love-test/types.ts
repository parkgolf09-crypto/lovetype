export interface Question {
  id: number;
  text: string;
  axis: 'EI' | 'SN' | 'TF' | 'JP';
  imageUrl: string;
  choices: {
    A: { text: string; value: 'E' | 'S' | 'T' | 'J' };
    B: { text: string; value: 'I' | 'N' | 'F' | 'P' };
  };
}

interface CompatibilityDetail {
  partnerCode: string;
  partnerName: string;
  title: string;
  description: string;
}

export interface LoveType {
  code: string;
  name: string;
  title: string;
  description: string;
  imageUrl: string;
  compatibility: {
    best: CompatibilityDetail;
    good: CompatibilityDetail;
    soSo: CompatibilityDetail;
    challenge: CompatibilityDetail;
    wildcard?: CompatibilityDetail;
  };
}

export interface Scores {
  E: number;
  I: number;
  S: number;
  N: number;
  T: number;
  F: number;
  J: number;
  P: number;
}
