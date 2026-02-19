import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface ProductAssessment {
    id: bigint;
    blob: ExternalBlob;
    assessmentValue: bigint;
}
export interface RegionalSafetyData {
    region: string;
    productCount: bigint;
}
export interface IngredientAnalysis {
    healthRisks: Array<string>;
    harmfulIngredient: string;
    ingredientCategories: Array<string>;
}
export interface ProductScan {
    id: bigint;
    productName: string;
    riskLevel: RiskLevel;
}
export interface FSSAILicenseValidation {
    isDuplicate: boolean;
    expirationDate?: string;
    licenseNumber: string;
    isValid: boolean;
    qrCode?: string;
}
export interface UserHealthProfile {
    age: bigint;
    weight: bigint;
}
export enum RiskLevel {
    safe = "safe",
    dangerous = "dangerous",
    moderate = "moderate"
}
export interface backendInterface {
    addFSSAILicense(licenseNumber: string, isValid: boolean, expirationDate: string | null, isDuplicate: boolean, qrCode: string | null): Promise<void>;
    addProductScan(productName: string, riskLevel: RiskLevel): Promise<void>;
    getFSSAILicense(licenseNumber: string): Promise<FSSAILicenseValidation>;
    getIngredientAnalysis(harmfulIngredient: string): Promise<IngredientAnalysis>;
    getProductAssessment(id: bigint): Promise<ProductAssessment>;
    getProductScan(id: bigint): Promise<ProductScan>;
    getRegionalSafetyData(region: string): Promise<RegionalSafetyData>;
    getUserHealthProfile(userId: Principal): Promise<UserHealthProfile>;
    recordRegionalSafetyData(region: string, productCount: bigint): Promise<void>;
    saveIngredientAnalysis(harmfulIngredient: string, ingredientCategories: Array<string>, healthRisks: Array<string>): Promise<void>;
    saveUserHealthProfile(age: bigint, weight: bigint): Promise<void>;
    uploadProductAssessment(blob: ExternalBlob, assessmentValue: bigint): Promise<void>;
}
