import { SessionMode } from '../../common/enums';
export declare class ConfidenceEngineService {
    computeConfidence(technicalScore: number, fundamentalScore: number, sessionMode: SessionMode, playbookAlignment: boolean): number;
}
