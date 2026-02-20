import Map "mo:core/Map";
import List "mo:core/List";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Time "mo:core/Time";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import Migration "migration";

(with migration = Migration.run)
actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  type Language =
    {
      #hindi;
      #english;
      #urdu;
      #bengali;
      #tamil;
      #telugu;
      #marathi;
      #gujarati;
      #punjabi;
      #kannada;
      #malayalam;
      #odia;
      #assamese;
      #sanskrit;
      #konkani;
      #manipuri;
      #nepali;
      #bodo;
      #santhali;
      #maithili;
      #dogri;
      #kashmiri;
    };

  type RiskLevel = { #safe; #moderate; #dangerous };

  type ProductAssessment = { assessmentValue : Nat; blob : Storage.ExternalBlob };
  type ECodeRisk = { code : Text; riskDescription : Text };
  type IngredientAnalysis = {
    harmfulIngredient : Text;
    ingredientCategories : [Text];
    healthRisks : [Text];
  };
  type FSSAILicenseValidation = {
    licenseNumber : Text;
    isValid : Bool;
    expirationDate : ?Text;
    isDuplicate : Bool;
    qrCode : ?Text;
  };
  type ProductScan = { productName : Text; riskLevel : RiskLevel };
  type RegionalSafetyData = { region : Text; productCount : Nat };
  type UserHealthProfile = { age : Nat; weight : Nat };

  type AdulterantReport = {
    productName : Text;
    adulterantDescription : Text;
    visualAppearance : Text;
    problemExplanation : Text;
    reporterLocation : Text;
    timestamp : Int;
    reporter : Principal;
  };

  type VegetarianScanResult = {
    isVegetarian : Bool;
    certificationDetected : Bool;
    hiddenIngredients : [Text];
    confidenceScore : Float;
  };

  type CertificationMark = {
    markName : Text;
    issuingAuthority : Text;
    meaning : Text;
    complianceStandards : Text;
  };

  type CertificationMarksDecodeResult = {
    detectedMarks : [CertificationMark];
  };

  type VeganComplianceScanResult = {
    isVegan : Bool;
    veganCertificationDetected : Bool;
    animalDerivedIngredients : [(Text, Text)];
    veganAlternatives : [Text];
  };

  public type UserProfile = {
    name : Text;
  };

  let productAssessments = Map.empty<Nat, ProductAssessment>();
  let ingredientAnalyses = Map.empty<Text, IngredientAnalysis>();
  let fssaiLicenses = Map.empty<Text, FSSAILicenseValidation>();
  let productScans = Map.empty<Nat, ProductScan>();
  let userHealthProfiles = Map.empty<Principal, UserHealthProfile>();
  let regionalSafetyDataMap = Map.empty<Text, RegionalSafetyData>();
  let adulterantReports = Map.empty<Nat, AdulterantReport>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  var nextReportId : Nat = 0;

  // Chat Data Structures
  type ChatMessage = {
    sender : Principal;
    message : Text;
    timestamp : Int;
    isAI : Bool;
  };

  let chatMessagesByUser = Map.empty<Principal, List.List<ChatMessage>>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public shared ({ caller }) func uploadProductAssessment(blob : Storage.ExternalBlob, assessmentValue : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can upload product assessments");
    };
    let productAssessment : ProductAssessment = { assessmentValue; blob };
    productAssessments.add(assessmentValue, productAssessment);
  };

  public query ({ caller }) func getProductAssessment(id : Nat) : async ProductAssessment {
    switch (productAssessments.get(id)) {
      case (null) { Runtime.trap("Product assessment not found") };
      case (?product) { product };
    };
  };

  public shared ({ caller }) func saveIngredientAnalysis(harmfulIngredient : Text, ingredientCategories : [Text], healthRisks : [Text]) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can save ingredient analyses");
    };
    let ingredientAnalysis : IngredientAnalysis = { harmfulIngredient; ingredientCategories; healthRisks };
    ingredientAnalyses.add(harmfulIngredient, ingredientAnalysis);
  };

  public query ({ caller }) func getIngredientAnalysis(harmfulIngredient : Text) : async IngredientAnalysis {
    switch (ingredientAnalyses.get(harmfulIngredient)) {
      case (null) { Runtime.trap("Ingredient analysis not found") };
      case (?ingredient) { ingredient };
    };
  };

  public shared ({ caller }) func addFSSAILicense(licenseNumber : Text, isValid : Bool, expirationDate : ?Text, isDuplicate : Bool, qrCode : ?Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add FSSAI licenses");
    };
    let fssaiLicense : FSSAILicenseValidation = {
      licenseNumber;
      isValid;
      expirationDate;
      isDuplicate;
      qrCode;
    };
    fssaiLicenses.add(licenseNumber, fssaiLicense);
  };

  public query ({ caller }) func getFSSAILicense(licenseNumber : Text) : async FSSAILicenseValidation {
    switch (fssaiLicenses.get(licenseNumber)) {
      case (null) { Runtime.trap("FSSAI license not found") };
      case (?license) { license };
    };
  };

  public shared ({ caller }) func addProductScan(productName : Text, riskLevel : RiskLevel) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add product scans");
    };
    let productScan : ProductScan = { productName; riskLevel };
    productScans.add(productScans.size(), productScan);
  };

  public query ({ caller }) func getProductScan(id : Nat) : async ProductScan {
    switch (productScans.get(id)) {
      case (null) { Runtime.trap("Product scan not found") };
      case (?product) { product };
    };
  };

  public shared ({ caller }) func saveUserHealthProfile(age : Nat, weight : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save health profiles");
    };
    let userHealthProfile : UserHealthProfile = { age; weight };
    userHealthProfiles.add(caller, userHealthProfile);
  };

  public query ({ caller }) func getUserHealthProfile(userId : Principal) : async UserHealthProfile {
    if (caller != userId and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own health profile");
    };
    switch (userHealthProfiles.get(userId)) {
      case (null) { Runtime.trap("User health profile not found") };
      case (?user) { user };
    };
  };

  public shared ({ caller }) func recordRegionalSafetyData(region : Text, productCount : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can record regional safety data");
    };
    let regionalSafetyData : RegionalSafetyData = { region; productCount };
    regionalSafetyDataMap.add(region, regionalSafetyData);
  };

  public query ({ caller }) func getRegionalSafetyData(region : Text) : async RegionalSafetyData {
    switch (regionalSafetyDataMap.get(region)) {
      case (null) { Runtime.trap("Regional safety data not found") };
      case (?regionData) { regionData };
    };
  };

  public shared ({ caller }) func submitAdulterantReport(productName : Text, adulterantDescription : Text, visualAppearance : Text, problemExplanation : Text, reporterLocation : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can submit adulterant reports");
    };
    let report : AdulterantReport = {
      productName;
      adulterantDescription;
      visualAppearance;
      problemExplanation;
      reporterLocation;
      timestamp = Time.now();
      reporter = caller;
    };
    adulterantReports.add(nextReportId, report);
    nextReportId += 1;
  };

  public query ({ caller }) func getAdulterantReport(reportId : Nat) : async AdulterantReport {
    switch (adulterantReports.get(reportId)) {
      case (null) { Runtime.trap("Adulterant report not found") };
      case (?report) { report };
    };
  };

  public shared ({ caller }) func performVegetarianScan(isVegetarian : Bool, certificationDetected : Bool, hiddenIngredients : [Text], confidenceScore : Float) : async VegetarianScanResult {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can perform vegetarian scans");
    };
    {
      isVegetarian;
      certificationDetected;
      hiddenIngredients;
      confidenceScore;
    };
  };

  public query ({ caller }) func decodeCertificationMarks(detectedMarks : [CertificationMark]) : async CertificationMarksDecodeResult {
    { detectedMarks };
  };

  public shared ({ caller }) func performVeganComplianceScan(isVegan : Bool, veganCertificationDetected : Bool, animalDerivedIngredients : [(Text, Text)], veganAlternatives : [Text]) : async VeganComplianceScanResult {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can perform vegan compliance scans");
    };
    {
      isVegan;
      veganCertificationDetected;
      animalDerivedIngredients;
      veganAlternatives;
    };
  };

  // Chatbot-related functions

  /// Appends a chat message to the user's persistent chat history.
  public shared ({ caller }) func sendChatMessage(message : Text) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can send chat messages");
    };

    let chatMessage : ChatMessage = {
      sender = caller;
      message;
      timestamp = Time.now();
      isAI = false;
    };
    addMessageToUserHistory(caller, chatMessage);

    // Placeholder AI response (for integration with AI models)
    let aiResponse : ChatMessage = {
      sender = _getSystemIdentity();
      message = "This is a placeholder AI response. Actual AI integration would provide more detailed answers regarding food adulteration, E-codes, and food safety topics.";
      timestamp = Time.now();
      isAI = true;
    };
    addMessageToUserHistory(caller, aiResponse);

    aiResponse.message;
  };

  /// Retrieves the chat history of the caller.
  public query ({ caller }) func getChatHistory() : async [ChatMessage] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view chat history");
    };
    getMessagesForUser(caller);
  };

  /// Retrieves messages for the specified user.
  public query ({ caller }) func getMessagesForUserQuery(requestedPrincipal : Principal) : async [ChatMessage] {
    if (caller != requestedPrincipal and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own chat history");
    };
    getMessagesForUser(requestedPrincipal);
  };

  /// Retrieves all messages for a given user.
  func getMessagesForUser(user : Principal) : [ChatMessage] {
    switch (chatMessagesByUser.get(user)) {
      case (?messages) { messages.toArray() };
      case (null) { [] };
    };
  };

  /// Adds a message to the specified user's history.
  func addMessageToUserHistory(user : Principal, newMessage : ChatMessage) : () {
    let currentHistory = switch (chatMessagesByUser.get(user)) {
      case (?messages) { messages };
      case (null) { List.empty<ChatMessage>() };
    };
    currentHistory.add(newMessage);
    chatMessagesByUser.add(user, currentHistory);
  };

  /// Returns the system's principal (not representing an actual identity).
  func _getSystemIdentity() : Principal {
    Principal.fromText("2vxsx-fae");
  };
};
