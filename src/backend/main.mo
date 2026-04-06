import Time "mo:core/Time";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Nat "mo:core/Nat";

actor {
  type Submission = {
    name : Text;
    projectType : Text;
    message : Text;
    timestamp : Int;
  };

  module Submission {
    public func compare(sub1 : Submission, sub2 : Submission) : Order.Order {
      Text.compare(sub1.name, sub2.name);
    };

    public func compareByTimestamp(sub1 : Submission, sub2 : Submission) : Order.Order {
      Int.compare(sub1.timestamp, sub2.timestamp);
    };
  };

  let submissions = Map.empty<Nat, Submission>();
  var nextId = 0;

  public shared ({ caller }) func submitContactForm(name : Text, projectType : Text, message : Text) : async Nat {
    let submission : Submission = {
      name;
      projectType;
      message;
      timestamp = Time.now();
    };

    submissions.add(nextId, submission);
    let currentId = nextId;
    nextId += 1;
    currentId;
  };

  public query ({ caller }) func getAllSubmissionsByTimestamp() : async [Submission] {
    submissions.values().toArray().sort(Submission.compareByTimestamp);
  };

  public query ({ caller }) func getSubmissionCount() : async Nat {
    submissions.size();
  };
};
