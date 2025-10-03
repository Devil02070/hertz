import React from "react";
import { Label12, Xs } from "@/components/typography";
import { ChevronDown } from "lucide-react";
import { useOpenOrders } from "@/hooks/useOpenOrders";

const OrdersTable = ({ selectedPair }: { selectedPair: string }) => {

  const { orders, loading, error } = useOpenOrders(
    "0x1824d7cd50be70f4c3a8a6ac266d35e928b665fb91ef74d1b5165645e01e997a"
  );

  const filteredOrders = selectedPair && selectedPair !== "all"
    ? orders.filter(p => p?.pair && p.pair.toLowerCase() === selectedPair.toLowerCase())
    : orders;


  const Header = () => (
    <div className="grid grid-cols-11">
      <Xs weight="regular" className="text-subtlest flex gap-1 items-center">
        Coin/side <ChevronDown size={14} />
      </Xs>
      <Xs weight="regular" className="text-subtlest text-center">Type</Xs>
      <Xs weight="regular" className="text-subtlest text-center">Size</Xs>
      <Xs weight="regular" className="text-subtlest text-center">Original size</Xs>
      <Xs weight="regular" className="text-subtlest text-center">Trade value</Xs>
      <Xs weight="regular" className="text-subtlest text-center">Mark Price</Xs>
      <Xs weight="regular" className="text-subtlest text-center">Reduce Only</Xs>
      <Xs weight="regular" className="text-subtlest text-center">Conditions</Xs>
      <Xs weight="regular" className="text-subtlest text-center">Expires in</Xs>
      <Xs weight="regular" className="text-subtlest text-center">Date</Xs>
      <Xs weight="regular" className="text-subtlest text-right">Actions</Xs>
    </div>
  );

  const Row = ({ item }: { item: typeof orders[number] }) => (
    <div className="grid grid-cols-11">
      {/* Coin/Side */}
      <div className="flex gap-1 items-center">
        <span className="flex size-2 rounded-full bg-success" />
        <Xs>{item.pair}</Xs>
      </div>

      <div className="flex items-center justify-center">
        <Xs className="text-center">{""}</Xs>
      </div>
      <div className="flex items-center justify-center">
        <Xs className="text-center">{item.size}</Xs>
      </div>
      <div className="flex items-center justify-center">
        <Xs className="text-center">{item.originalSize}</Xs>
      </div>
      <div className="flex items-center justify-center">
        <Xs className="text-center">{item.tradeValue}</Xs>
      </div>
      <div className="flex items-center justify-center">
        <Xs className="text-center">{item.markPrice}</Xs>
      </div>
      <div className="flex items-center justify-center">
        <Xs className="text-center">{item.reduceOnly?.toString() ?? "N/A"}</Xs>
      </div>
      <div className="flex items-center justify-center">
        <Xs className="text-center">{item.condition}</Xs>
      </div>
      <div className="flex items-center justify-center">
        <Xs className="text-center">{item.expire ? item.expire.toLocaleDateString() : ''}</Xs>
      </div>
      <div className="flex items-center justify-center">
        <Xs className="text-center">{""}</Xs>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-2">
        <Label12 className="text-right text-[#BC90F0] underline">Close</Label12>
      </div>
    </div>
  );



  if (loading) {
    return <div className="text-center py-6 text-subtlest">Loading orders...</div>;
  }

  if (error) {
    return (
      <div className="text-center py-6 text-red-500">
        Failed to load positions. <button className="underline">Retry</button>
      </div>
    );
  }

  if (!filteredOrders || filteredOrders.length === 0) {
    return <div className="text-center py-6 text-subtlest">No order available.</div>;
  }

  return (
    <div className="space-y-3">
      <Header />
      <div className="space-y-3">
        {filteredOrders.map((item, idx) => (
          <Row key={idx} item={item} />
        ))}
      </div>
    </div>
  );
};

export default OrdersTable;
