import Map "mo:core/Map";
import List "mo:core/List";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Storage "blob-storage/Storage";

module {
  type OldActor = {
    nextReportId : Nat;
    productAssessments : Map.Map<Nat, { assessmentValue : Nat; blob : Storage.ExternalBlob }>;
    ingredientAnalyses : Map.Map<Text, { harmfulIngredient : Text; ingredientCategories : [Text]; healthRisks : [Text] }>;
    fssaiLicenses : Map.Map<Text, {
      licenseNumber : Text;
      isValid : Bool;
      expirationDate : ?Text;
      isDuplicate : Bool;
      qrCode : ?Text;
    }>;
    productScans : Map.Map<Nat, { productName : Text; riskLevel : { #safe; #moderate; #dangerous } }>;
    userHealthProfiles : Map.Map<Principal, { age : Nat; weight : Nat }>;
    regionalSafetyDataMap : Map.Map<Text, { region : Text; productCount : Nat }>;
    adulterantReports : Map.Map<Nat, {
      productName : Text;
      adulterantDescription : Text;
      visualAppearance : Text;
      problemExplanation : Text;
      reporterLocation : Text;
      timestamp : Int;
      reporter : Principal;
    }>;
    userProfiles : Map.Map<Principal, { name : Text }>;
  };

  type NewActor = {
    nextReportId : Nat;
    productAssessments : Map.Map<Nat, { assessmentValue : Nat; blob : Storage.ExternalBlob }>;
    ingredientAnalyses : Map.Map<Text, { harmfulIngredient : Text; ingredientCategories : [Text]; healthRisks : [Text] }>;
    fssaiLicenses : Map.Map<Text, {
      licenseNumber : Text;
      isValid : Bool;
      expirationDate : ?Text;
      isDuplicate : Bool;
      qrCode : ?Text;
    }>;
    productScans : Map.Map<Nat, { productName : Text; riskLevel : { #safe; #moderate; #dangerous } }>;
    userHealthProfiles : Map.Map<Principal, { age : Nat; weight : Nat }>;
    regionalSafetyDataMap : Map.Map<Text, { region : Text; productCount : Nat }>;
    adulterantReports : Map.Map<Nat, {
      productName : Text;
      adulterantDescription : Text;
      visualAppearance : Text;
      problemExplanation : Text;
      reporterLocation : Text;
      timestamp : Int;
      reporter : Principal;
    }>;
    userProfiles : Map.Map<Principal, { name : Text }>;
    chatMessagesByUser : Map.Map<Principal, List.List<{
      sender : Principal;
      message : Text;
      timestamp : Int;
      isAI : Bool;
    }>>;
  };

  public func run(old : OldActor) : NewActor {
    let chatMessagesByUser = Map.empty<Principal, List.List<{
      sender : Principal;
      message : Text;
      timestamp : Int;
      isAI : Bool;
    }>>();
    { old with chatMessagesByUser };
  };
};
