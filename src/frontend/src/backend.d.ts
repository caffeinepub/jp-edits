import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Submission {
    projectType: string;
    name: string;
    message: string;
    timestamp: bigint;
}
export interface backendInterface {
    getAllSubmissionsByTimestamp(): Promise<Array<Submission>>;
    getSubmissionCount(): Promise<bigint>;
    submitContactForm(name: string, projectType: string, message: string): Promise<bigint>;
}
