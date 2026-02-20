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
export interface CertificationMark {
    meaning: string;
    markName: string;
    complianceStandards: string;
    issuingAuthority: string;
}
export interface IngredientAnalysis {
    healthRisks: Array<string>;
    harmfulIngredient: string;
    ingredientCategories: Array<string>;
}
export interface CertificationMarksDecodeResult {
    detectedMarks: Array<CertificationMark>;
}
export interface ProductAssessment {
    blob: ExternalBlob;
    assessmentValue: bigint;
}
export interface AdulterantReport {
    reporterLocation: string;
    productName: string;
    problemExplanation: string;
    timestamp: bigint;
    visualAppearance: string;
    reporter: Principal;
    adulterantDescription: string;
}
export interface VegetarianScanResult {
    certificationDetected: boolean;
    confidenceScore: number;
    isVegetarian: boolean;
    hiddenIngredients: Array<string>;
}
export interface RegionalSafetyData {
    region: string;
    productCount: bigint;
}
export interface VeganComplianceScanResult {
    veganAlternatives: Array<string>;
    animalDerivedIngredients: Array<[string, string]>;
    veganCertificationDetected: boolean;
    isVegan: boolean;
}
export interface ProductScan {
    productName: string;
    riskLevel: RiskLevel;
}
export interface ChatMessage {
    isAI: boolean;
    sender: Principal;
    message: string;
    timestamp: bigint;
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
export interface UserProfile {
    name: string;
}
export enum RiskLevel {
    safe = "safe",
    dangerous = "dangerous",
    moderate = "moderate"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addFSSAILicense(licenseNumber: string, isValid: boolean, expirationDate: string | null, isDuplicate: boolean, qrCode: string | null): Promise<void>;
    addProductScan(productName: string, riskLevel: RiskLevel): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    decodeCertificationMarks(detectedMarks: Array<CertificationMark>): Promise<CertificationMarksDecodeResult>;
    getAdulterantReport(reportId: bigint): Promise<AdulterantReport>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    /**
     * / Retrieves the chat history of the caller.
     */
    getChatHistory(): Promise<Array<ChatMessage>>;
    getFSSAILicense(licenseNumber: string): Promise<FSSAILicenseValidation>;
    getIngredientAnalysis(harmfulIngredient: string): Promise<IngredientAnalysis>;
    /**
     * / Retrieves messages for the specified user.
     */
    getMessagesForUserQuery(requestedPrincipal: Principal): Promise<Array<ChatMessage>>;
    getProductAssessment(id: bigint): Promise<ProductAssessment>;
    getProductScan(id: bigint): Promise<ProductScan>;
    getRegionalSafetyData(region: string): Promise<RegionalSafetyData>;
    getUserHealthProfile(userId: Principal): Promise<UserHealthProfile>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    performVeganComplianceScan(isVegan: boolean, veganCertificationDetected: boolean, animalDerivedIngredients: Array<[string, string]>, veganAlternatives: Array<string>): Promise<VeganComplianceScanResult>;
    performVegetarianScan(isVegetarian: boolean, certificationDetected: boolean, hiddenIngredients: Array<string>, confidenceScore: number): Promise<VegetarianScanResult>;
    recordRegionalSafetyData(region: string, productCount: bigint): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveIngredientAnalysis(harmfulIngredient: string, ingredientCategories: Array<string>, healthRisks: Array<string>): Promise<void>;
    saveUserHealthProfile(age: bigint, weight: bigint): Promise<void>;
    /**
     * / Appends a chat message to the user's persistent chat history.
     */
    sendChatMessage(message: string): Promise<string>;
    submitAdulterantReport(productName: string, adulterantDescription: string, visualAppearance: string, problemExplanation: string, reporterLocation: string): Promise<void>;
    uploadProductAssessment(blob: ExternalBlob, assessmentValue: bigint): Promise<void>;
}
