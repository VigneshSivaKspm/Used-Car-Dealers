import { useState } from 'react';
import { X, Plus, Info, Eye } from 'lucide-react';

export default function ComparisonTable({
  allVehicles,
  selectedIds,
  onAddVehicle,
  onRemoveVehicle,
  onViewDetails,
}) {
  const [pickerValue, setPickerValue] = useState('');

  const comparedVehicles = selectedIds
    .map((id) => allVehicles.find((v) => v.id === id))
    .filter(Boolean);

  const availableToAdd = allVehicles.filter((v) => !selectedIds.includes(v.id));

  const handleAddChange = (e) => {
    const id = e.target.value;
    if (id) {
      onAddVehicle(id);
      setPickerValue('');
    }
  };

  const rows = [
    { key: 'categoryLabel', label: 'Vehicle Category', highlightDiff: true },
    { key: 'year', label: 'Model Year', mono: true, highlightDiff: true },
    { key: 'mileageLabel', label: 'Recorded Mileage Example', mono: true, highlightDiff: true },
    { key: 'fuel', label: 'Fuel', highlightDiff: true },
    { key: 'transmission', label: 'Transmission', highlightDiff: true },
    { key: 'seating', label: 'Seating', mono: true, highlightDiff: true },
    { key: 'ownership', label: 'Example Ownership', highlightDiff: true },
    { key: 'priceLabel', label: 'Illustrative Price', mono: true, highlightDiff: true },
  ];

  const isRowDifferent = (key) => {
    if (comparedVehicles.length < 2) return false;
    const values = comparedVehicles.map((v) => String(v[key]));
    return new Set(values).size > 1;
  };

  return (
    <div className="space-y-5">
      {/* Add Vehicle Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white rounded-2xl border border-[#DCE5EA] p-4 sm:p-5">
        <div className="flex items-center gap-2 text-sm text-[#657480]">
          <Info className="w-4 h-4 text-[#164B63] shrink-0" aria-hidden="true" />
          <span>
            Comparing{' '}
            <strong className="font-mono-spec text-[#183044]">
              {comparedVehicles.length}
            </strong>{' '}
            of 3 fictional vehicles. Differences are highlighted neutrally without rankings.
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <label htmlFor="compare-add-select" className="sr-only">
            Add a vehicle to compare
          </label>
          <div className="relative flex-1 sm:w-64">
            <select
              id="compare-add-select"
              value={pickerValue}
              onChange={handleAddChange}
              disabled={comparedVehicles.length >= 3 || availableToAdd.length === 0}
              className="w-full h-10 pl-3.5 pr-8 rounded-xl border border-[#DCE5EA] bg-[#FAFBFC] text-sm font-medium text-[#183044] disabled:opacity-50"
            >
              <option value="">
                {comparedVehicles.length >= 3
                  ? 'Maximum 3 cars selected'
                  : '+ Add a sample car to compare...'}
              </option>
              {availableToAdd.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name} ({v.year} — {v.priceLabel})
                </option>
              ))}
            </select>
          </div>
          <span className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#EDF3F6] text-[#164B63]">
            <Plus className="w-4 h-4" aria-hidden="true" />
          </span>
        </div>
      </div>

      {/* Desktop/Tablet Structured Comparison Table */}
      {comparedVehicles.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#DCE5EA] p-10 text-center">
          <p className="font-heading font-semibold text-lg text-[#183044]">
            No vehicles selected for comparison.
          </p>
          <p className="text-sm text-[#657480] mt-1">
            Use the selector above or click Compare on any listing card to add up to three sample vehicles.
          </p>
        </div>
      ) : (
        <>
          <div className="hidden md:block bg-white rounded-2xl border border-[#DCE5EA] shadow-[var(--shadow-card)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#DCE5EA] bg-[#FAFBFC]">
                    <th
                      scope="col"
                      className="w-56 p-5 align-bottom text-xs font-semibold uppercase tracking-wider text-[#657480]"
                    >
                      Specification
                    </th>
                    {comparedVehicles.map((car) => (
                      <th key={car.id} scope="col" className="p-5 align-top min-w-[220px]">
                        <div className="relative rounded-xl overflow-hidden border border-[#DCE5EA] bg-[#EDF3F6] aspect-[4/3] mb-3">
                          <img
                            src={car.image}
                            alt={car.alt}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                          <button
                            type="button"
                            onClick={() => onRemoveVehicle(car.id)}
                            aria-label={`Remove ${car.name} from comparison`}
                            className="absolute top-2 right-2 w-7 h-7 rounded-lg bg-white/95 hover:bg-white text-[#183044] border border-[#DCE5EA] inline-flex items-center justify-center shadow-xs cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-heading font-bold text-base text-[#183044]">
                              {car.name}
                            </p>
                            <p className="text-xs text-[#657480] font-normal">
                              Demonstration listing
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onViewDetails(car)}
                            className="text-xs font-semibold text-[#164B63] hover:underline inline-flex items-center gap-1 shrink-0 cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Details</span>
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE5EA] text-sm">
                  {rows.map((row) => {
                    const diff = row.highlightDiff && isRowDifferent(row.key);
                    return (
                      <tr key={row.key} className={diff ? 'bg-[#E5F4EE]/35' : 'bg-white'}>
                        <th
                          scope="row"
                          className="px-5 py-3.5 font-semibold text-[#183044] bg-[#FAFBFC]/80"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span>{row.label}</span>
                            {diff && (
                              <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#E5F4EE] text-[#164B63]">
                                Differs
                              </span>
                            )}
                          </div>
                        </th>
                        {comparedVehicles.map((car) => (
                          <td
                            key={`${car.id}-${row.key}`}
                            className={`px-5 py-3.5 text-[#202C35] ${
                              row.mono ? 'font-mono-spec font-medium' : 'font-medium'
                            } ${row.key === 'priceLabel' ? 'text-[#164B63] font-semibold' : ''}`}
                          >
                            {car[row.key]}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Responsive Comparison Cards */}
          <div className="md:hidden grid grid-cols-1 gap-4">
            {comparedVehicles.map((car) => (
              <div
                key={car.id}
                className="bg-white rounded-2xl border border-[#DCE5EA] overflow-hidden shadow-[var(--shadow-card)]"
              >
                <div className="flex items-center gap-3.5 p-4 border-b border-[#DCE5EA] bg-[#FAFBFC]">
                  <img
                    src={car.image}
                    alt={car.alt}
                    className="w-24 h-18 object-cover rounded-xl border border-[#DCE5EA] shrink-0"
                    loading="lazy"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-heading font-bold text-base text-[#183044] truncate">
                      {car.name}
                    </h4>
                    <p className="font-mono-spec font-semibold text-sm text-[#164B63]">
                      {car.priceLabel}
                    </p>
                    <button
                      type="button"
                      onClick={() => onViewDetails(car)}
                      className="text-xs font-semibold text-[#164B63] underline mt-1 cursor-pointer"
                    >
                      View Details
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveVehicle(car.id)}
                    aria-label={`Remove ${car.name} from comparison`}
                    className="p-2 rounded-lg border border-[#DCE5EA] bg-white text-[#183044] cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
                <dl className="divide-y divide-[#DCE5EA] text-xs">
                  {rows.map((row) => (
                    <div key={row.key} className="flex items-center justify-between px-4 py-2.5">
                      <dt className="text-[#657480] font-medium">{row.label}</dt>
                      <dd className="font-mono-spec font-semibold text-[#183044]">
                        {car[row.key]}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
