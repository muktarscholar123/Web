import CommodityCard from './CommodityCard';

export default function CommodityGrid({ commodities }) {
  return (
    <div className="grid-3">
      {commodities.map((commodity) => (
        <CommodityCard key={commodity.id} commodity={commodity} />
      ))}
    </div>
  );
}
