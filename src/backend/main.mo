import Map "mo:core/Map";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Array "mo:core/Array";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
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
  type ProductAssessment = { id : Nat; blob : Storage.ExternalBlob; assessmentValue : Nat };

  type ECodeRisk = {
    code : Text;
    riskDescription : Text;
  };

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

  type ProductScan = {
    id : Nat;
    productName : Text;
    riskLevel : RiskLevel;
  };

  type UserHealthProfile = {
    age : Nat;
    weight : Nat;
  };

  type RegionalSafetyData = {
    region : Text;
    productCount : Nat;
  };

  var nextProductId = 0;
  let productAssessments = Map.empty<Nat, ProductAssessment>();
  let ingredientAnalyses = Map.empty<Text, IngredientAnalysis>();
  let fssaiLicenses = Map.empty<Text, FSSAILicenseValidation>();
  let productScans = Map.empty<Nat, ProductScan>();
  let userHealthProfiles = Map.empty<Principal, UserHealthProfile>();
  let regionalSafetyDataMap = Map.empty<Text, RegionalSafetyData>();

  public shared ({ caller }) func uploadProductAssessment(blob : Storage.ExternalBlob, assessmentValue : Nat) : async () {
    let id = nextProductId;
    nextProductId += 1;

    let productAssessment : ProductAssessment = {
      id;
      assessmentValue;
      blob;
    };

    productAssessments.add(id, productAssessment);
  };

  public query ({ caller }) func getProductAssessment(id : Nat) : async ProductAssessment {
    switch (productAssessments.get(id)) {
      case (null) { Runtime.trap("Image not found") };
      case (?product) { product };
    };
  };

  public shared ({ caller }) func saveIngredientAnalysis(harmfulIngredient : Text, ingredientCategories : [Text], healthRisks : [Text]) : async () {
    let ingredientAnalysis : IngredientAnalysis = {
      harmfulIngredient;
      ingredientCategories;
      healthRisks;
    };

    ingredientAnalyses.add(harmfulIngredient, ingredientAnalysis);
  };

  public query ({ caller }) func getIngredientAnalysis(harmfulIngredient : Text) : async IngredientAnalysis {
    switch (ingredientAnalyses.get(harmfulIngredient)) {
      case (null) { Runtime.trap("Image not found") };
      case (?ingredient) { ingredient };
    };
  };

  public shared ({ caller }) func addFSSAILicense(licenseNumber : Text, isValid : Bool, expirationDate : ?Text, isDuplicate : Bool, qrCode : ?Text) : async () {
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
      case (null) { Runtime.trap("Image not found") };
      case (?license) { license };
    };
  };

  public shared ({ caller }) func addProductScan(productName : Text, riskLevel : RiskLevel) : async () {
    let id = nextProductId;
    nextProductId += 1;

    let productScan : ProductScan = {
      id;
      productName;
      riskLevel;
    };

    productScans.add(id, productScan);
  };

  public query ({ caller }) func getProductScan(id : Nat) : async ProductScan {
    switch (productScans.get(id)) {
      case (null) { Runtime.trap("Image not found") };
      case (?product) { product };
    };
  };

  public shared ({ caller }) func saveUserHealthProfile(age : Nat, weight : Nat) : async () {
    let userHealthProfile : UserHealthProfile = {
      age;
      weight;
    };

    userHealthProfiles.add(caller, userHealthProfile);
  };

  public query ({ caller }) func getUserHealthProfile(userId : Principal) : async UserHealthProfile {
    switch (userHealthProfiles.get(userId)) {
      case (null) { Runtime.trap("Image not found") };
      case (?user) { user };
    };
  };

  public shared ({ caller }) func recordRegionalSafetyData(region : Text, productCount : Nat) : async () {
    let regionalSafetyData : RegionalSafetyData = {
      region;
      productCount;
    };

    regionalSafetyDataMap.add(region, regionalSafetyData);
  };

  public query ({ caller }) func getRegionalSafetyData(region : Text) : async RegionalSafetyData {
    switch (regionalSafetyDataMap.get(region)) {
      case (null) { Runtime.trap("Image not found") };
      case (?regionData) { regionData };
    };
  };
};
