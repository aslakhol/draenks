import { classNames } from "@/utils/utils";
import { useVolumeUnit, VolumeUnit } from "./useVolumeUnit";

const options: { unit: VolumeUnit; label: string }[] = [
  { unit: "OZ", label: "oz" },
  { unit: "ML", label: "ml" },
];

const VolumeUnitToggle = () => {
  const [volumeUnit, setVolumeUnit] = useVolumeUnit();

  return (
    <div className="inline-flex rounded-md border border-gray-300 text-sm font-medium">
      {options.map(({ unit, label }) => (
        <button
          key={unit}
          type="button"
          aria-pressed={volumeUnit === unit}
          onClick={() => setVolumeUnit(unit)}
          className={classNames(
            "px-3 py-1 first:rounded-l-md last:rounded-r-md",
            volumeUnit === unit
              ? "bg-indigo-600 text-white"
              : "text-gray-500 hover:text-gray-900",
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default VolumeUnitToggle;
