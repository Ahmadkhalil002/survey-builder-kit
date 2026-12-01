import { QuestionDef } from '../../../types/survey';
export type StageDirection = 'forward' | 'backward';
export interface QuestionStageProps {
    question: QuestionDef;
    categoryLabel?: string;
    value: unknown;
    onChange: (value: unknown) => void;
    otherValue?: unknown;
    onOtherChange?: (value: string) => void;
    onAdvance: () => void;
    onBack: () => void;
    onSkip: () => void;
    canGoBack: boolean;
    canSkip: boolean;
    canAttemptAdvance: boolean;
    isFinalQuestion: boolean;
    error?: string;
    direction: StageDirection;
}
export declare function QuestionStage({ question, categoryLabel, value, onChange, otherValue, onOtherChange, onAdvance, onBack, onSkip, canGoBack, canSkip, canAttemptAdvance, isFinalQuestion, error, direction, }: QuestionStageProps): import("react").JSX.Element;
