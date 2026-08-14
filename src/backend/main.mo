// src/backend/main.mo
import HashMap "mo:base/HashMap";
import Text "mo:base/Text";
import Iter "mo:base/Iter";
import Time "mo:base/Time";
import Int "mo:base/Int";

actor {
    public type OrderStatus = {
        #pending;
        #collected;
        #washing;
        #ready;
        #delivered;
    };

    public type Order = {
        id : Text;
        customerName : Text;
        phone : Text;
        serviceType : Text;
        status : OrderStatus;
        address : Text;
        timestamp : Int;
    };

    // Stable storage for persistence across upgrades
    stable var orders_data : [(Text, Order)] = [];
    let orders = HashMap.fromIter<Text, Order>(orders_data.vals(), 10, Text.equal, Text.hash);

    // Persistence hook
    system func preupgrade() {
        orders_data := Iter.toArray(orders.entries());
    };

    public func createOrder(name : Text, phone : Text, service : Text, address : Text) : async Text {
        let id = Text.concat("DL-", Int.toText(Time.now()));
        let newOrder : Order = {
            id = id;
            customerName = name;
            phone = phone;
            serviceType = service;
            status = #pending;
            address = address;
            timestamp = Time.now();
        };
        orders.put(id, newOrder);
        return id;
    };

    public query func getAllOrders() : async [Order] {
        return Iter.toArray(orders.values());
    };

    public func updateStatus(id : Text, newStatus : OrderStatus) : async Bool {
        switch (orders.get(id)) {
            case (?order) {
                let updatedOrder : Order = {
                    order with status = newStatus;
                };
                orders.put(id, updatedOrder);
                return true;
            };
            case (null) return false;
        };
    };

    public query func getOrder(id : Text) : async ?Order {
        return orders.get(id);
    };
}
