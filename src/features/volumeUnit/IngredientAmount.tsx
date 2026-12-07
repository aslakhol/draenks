import { MeasurementUnit } from "@/backend/utils/zod";
import { useVolumeUnit, VolumeUnit } from "./useVolumeUnit";

const mlPerOz = 30;

type Amount = { amount: number; unit: MeasurementUnit };

const toVolumeUnit = ({ amount, unit }: Amount, volumeUnit: VolumeUnit) => {
  if (unit === "OZ" && volumeUnit === "ML") {
    return { amount: amount * mlPerOz, unit: volumeUnit };
  }
  if (unit === "ML" && volumeUnit === "OZ") {
    return {
      amount: Math.round((amount / mlPerOz) * 100) / 100,
      unit: volumeUnit,
    };
  }
  return { amount, unit };
};

const IngredientAmount = (props: Amount) => {
  const [volumeUnit] = useVolumeUnit();
  const { amount, unit } = toVolumeUnit(props, volumeUnit);

  return (
    <>
      {amount} {unit}
    </>
  );
};

export default IngredientAmount;
