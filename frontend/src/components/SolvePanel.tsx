import { useState } from 'react';
import { solveVrp } from '../api/client';
import { geocodeAddress } from '../api/geocode';
import RouteResults from './RouteResults';
import AddressForm, { type PassengerOrder } from './AddressForm';
import type {
  SolveVrpRequest,
  VrpSolveResult,
  VrpDepot,
  VrpRoute,
} from '../types';
import styles from './SolvePanel.module.css';

// ─── Default depots ──────────────────────────────────────────────────────────
const DEFAULT_DEPOTS: VrpDepot[] = [
  {
    Name: 'Dropty_Warehouse',
    longitude: 77.3744,
    latitude: 28.6275,
    TimeWindowStart1: '2026-05-14T14:30:00Z',
    TimeWindowEnd1: '2026-05-14T23:59:00Z',
  },
  {
    Name: 'IGI_Airport_T3',
    longitude: 77.1025,
    latitude: 28.5562,
    TimeWindowStart1: '2026-05-14T14:30:00Z',
    TimeWindowEnd1: '2026-05-14T23:59:00Z',
  },
];

const DEFAULT_ROUTES: VrpRoute[] = [
  {
    Name: 'Van_01',
    StartDepotName: 'Dropty_Warehouse',
    EndDepotName: 'IGI_Airport_T3',
    EarliestStartTime: '2026-05-14T15:00:00Z',
    LatestStartTime: '2026-05-14T15:40:00Z',
    Capacities: '150',
    MaxOrderCount: 4,
    MaxTotalTime: 420,
    MaxTotalDistance: 300,
    StartDepotServiceTime: 10,
    EndDepotServiceTime: 15,
  },
  {
    Name: 'Van_02',
    StartDepotName: 'Dropty_Warehouse',
    EndDepotName: 'IGI_Airport_T3',
    EarliestStartTime: '2026-05-14T15:15:00Z',
    LatestStartTime: '2026-05-14T15:55:00Z',
    Capacities: '150',
    MaxOrderCount: 4,
    MaxTotalTime: 420,
    MaxTotalDistance: 300,
    StartDepotServiceTime: 10,
    EndDepotServiceTime: 15,
  },
  {
    Name: 'Van_03',
    StartDepotName: 'Dropty_Warehouse',
    EndDepotName: 'IGI_Airport_T3',
    EarliestStartTime: '2026-05-14T15:30:00Z',
    LatestStartTime: '2026-05-14T16:10:00Z',
    Capacities: '150',
    MaxOrderCount: 4,
    MaxTotalTime: 420,
    MaxTotalDistance: 300,
    StartDepotServiceTime: 10,
    EndDepotServiceTime: 15,
  },
];

const DEFAULT_PASSENGERS: PassengerOrder[] = [
  {
    id: '1',
    Name: 'Cust_001',
    address: 'Connaught Place, New Delhi, Delhi',
    longitude: 77.2167,
    latitude: 28.6328,
    boardingTime: '2026-05-14T15:00:00Z',
    ServiceTime: 5,
    MaxViolationTime1: 30,
    DeliveryQuantities: '1',
  },
  {
    id: '2',
    Name: 'Cust_002',
    address: 'Dwarka Sector 10, New Delhi, Delhi',
    longitude: 77.049,
    latitude: 28.583,
    boardingTime: '2026-05-14T15:10:00Z',
    ServiceTime: 5,
    MaxViolationTime1: 30,
    DeliveryQuantities: '1',
  },
  {
    id: '3',
    Name: 'Cust_003',
    address: 'Sector 18, Noida, Uttar Pradesh',
    longitude: 77.3553,
    latitude: 28.5833,
    boardingTime: '2026-05-14T15:20:00Z',
    ServiceTime: 5,
    MaxViolationTime1: 30,
    DeliveryQuantities: '1',
  },
  {
    id: '4',
    Name: 'Cust_004',
    address: 'Rajouri Garden, West Delhi, Delhi',
    longitude: 77.122,
    latitude: 28.6488,
    boardingTime: '2026-05-14T15:30:00Z',
    ServiceTime: 5,
    MaxViolationTime1: 30,
    DeliveryQuantities: '1',
  },
  {
    id: '5',
    Name: 'Cust_005',
    address: 'Lajpat Nagar, South Delhi, Delhi',
    longitude: 77.2373,
    latitude: 28.5706,
    boardingTime: '2026-05-14T15:40:00Z',
    ServiceTime: 5,
    MaxViolationTime1: 30,
    DeliveryQuantities: '1',
  },
  {
    id: '6',
    Name: 'Cust_006',
    address: 'Janakpuri, West Delhi, Delhi',
    longitude: 77.0916,
    latitude: 28.6283,
    boardingTime: '2026-05-14T21:50:00Z',
    ServiceTime: 5,
    MaxViolationTime1: 30,
    DeliveryQuantities: '1',
  },
  {
    id: '7',
    Name: 'Cust_007',
    address: 'Indirapuram, Ghaziabad, Uttar Pradesh',
    longitude: 77.3726,
    latitude: 28.6435,
    boardingTime: '2026-05-14T22:00:00Z',
    ServiceTime: 5,
    MaxViolationTime1: 30,
    DeliveryQuantities: '1',
  },
  {
    id: '8',
    Name: 'Cust_008',
    address: 'Karol Bagh, Central Delhi, Delhi',
    longitude: 77.1913,
    latitude: 28.6513,
    boardingTime: '2026-05-14T22:10:00Z',
    ServiceTime: 5,
    MaxViolationTime1: 30,
    DeliveryQuantities: '1',
  },
  {
    id: '9',
    Name: 'Cust_009',
    address: 'Rohini Sector 3, North West Delhi, Delhi',
    longitude: 77.1518,
    latitude: 28.7106,
    boardingTime: '2026-05-14T22:20:00Z',
    ServiceTime: 5,
    MaxViolationTime1: 30,
    DeliveryQuantities: '1',
  },
  {
    id: '10',
    Name: 'Cust_010',
    address: 'Mayur Vihar Phase 1, East Delhi, Delhi',
    longitude: 77.2929,
    latitude: 28.6096,
    boardingTime: '2026-05-14T22:30:00Z',
    ServiceTime: 5,
    MaxViolationTime1: 30,
    DeliveryQuantities: '1',
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function toLocalDatetime(utcIso: string) {
  const d = new Date(utcIso);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}
function toUtcIso(local: string) {
  return new Date(local).toISOString();
}
function formatIST(utcIso: string) {
  return new Date(utcIso).toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
  });
}

// ─── Depot form state type ───────────────────────────────────────────────────
interface DepotForm {
  Name: string;
  longitude: string;
  latitude: string;
  TimeWindowStart1: string;
  TimeWindowEnd1: string;
}

const BLANK_DEPOT: DepotForm = {
  Name: '',
  longitude: '',
  latitude: '',
  TimeWindowStart1: '2026-05-14T14:30',
  TimeWindowEnd1: '2026-05-14T23:59',
};

function depotToForm(d: VrpDepot): DepotForm {
  return {
    Name: d.Name,
    longitude: String(d.longitude),
    latitude: String(d.latitude),
    TimeWindowStart1: d.TimeWindowStart1
      ? toLocalDatetime(d.TimeWindowStart1)
      : '',
    TimeWindowEnd1: d.TimeWindowEnd1 ? toLocalDatetime(d.TimeWindowEnd1) : '',
  };
}

function formToDepot(f: DepotForm): VrpDepot {
  return {
    Name: f.Name,
    longitude: parseFloat(f.longitude),
    latitude: parseFloat(f.latitude),
    TimeWindowStart1: f.TimeWindowStart1
      ? toUtcIso(f.TimeWindowStart1)
      : undefined,
    TimeWindowEnd1: f.TimeWindowEnd1 ? toUtcIso(f.TimeWindowEnd1) : undefined,
  };
}

// ─── Depot form UI ────────────────────────────────────────────────────────────
function DepotFormUI({
  form,
  onChange,
  onSave,
  onCancel,
  saveLabel,
}: {
  form: DepotForm;
  onChange: (f: DepotForm) => void;
  onSave: () => void;
  onCancel: () => void;
  saveLabel: string;
}) {
  const set = (key: keyof DepotForm, val: string) =>
    onChange({ ...form, [key]: val });
  return (
    <div className={styles.vehicleForm}>
      <div className={styles.formRow}>
        <label>Depot Name</label>
        <input
          className={styles.formInput}
          value={form.Name}
          placeholder="e.g. Main_Depot"
          onChange={(e) => set('Name', e.target.value)}
        />
      </div>
      <div className={styles.formRow2}>
        <div className={styles.formHalf}>
          <label>Longitude</label>
          <input
            className={styles.formInput}
            type="number"
            step="any"
            value={form.longitude}
            placeholder="e.g. 77.3744"
            onChange={(e) => set('longitude', e.target.value)}
          />
        </div>
        <div className={styles.formHalf}>
          <label>Latitude</label>
          <input
            className={styles.formInput}
            type="number"
            step="any"
            value={form.latitude}
            placeholder="e.g. 28.6275"
            onChange={(e) => set('latitude', e.target.value)}
          />
        </div>
      </div>
      <div className={styles.formRow2}>
        <div className={styles.formHalf}>
          <label>Open (local)</label>
          <input
            className={styles.formInput}
            type="datetime-local"
            value={form.TimeWindowStart1}
            onChange={(e) => set('TimeWindowStart1', e.target.value)}
          />
        </div>
        <div className={styles.formHalf}>
          <label>Close (local)</label>
          <input
            className={styles.formInput}
            type="datetime-local"
            value={form.TimeWindowEnd1}
            onChange={(e) => set('TimeWindowEnd1', e.target.value)}
          />
        </div>
      </div>
      <div className={styles.formActions}>
        <button className={styles.saveBtn} onClick={onSave}>
          {saveLabel}
        </button>
        <button className={styles.cancelBtn} onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}

// ─── Vehicle form state type ──────────────────────────────────────────────────
interface VehicleForm {
  Name: string;
  StartDepotName: string;
  EndDepotName: string;
  EarliestStartTime: string;
  LatestStartTime: string;
  Capacities: string;
  MaxOrderCount: number;
  MaxTotalTime: number;
  MaxTotalDistance: number;
  StartDepotServiceTime: number;
  EndDepotServiceTime: number;
}

const BLANK_VEHICLE: VehicleForm = {
  Name: '',
  StartDepotName: 'Dropty_Warehouse',
  EndDepotName: 'IGI_Airport_T3',
  EarliestStartTime: '2026-05-14T15:00',
  LatestStartTime: '2026-05-14T15:40',
  Capacities: '150',
  MaxOrderCount: 4,
  MaxTotalTime: 300,
  MaxTotalDistance: 200,
  StartDepotServiceTime: 10,
  EndDepotServiceTime: 15,
};

function routeToForm(r: VrpRoute): VehicleForm {
  return {
    Name: r.Name,
    StartDepotName: r.StartDepotName,
    EndDepotName: r.EndDepotName,
    EarliestStartTime: toLocalDatetime(
      r.EarliestStartTime ?? '2026-05-15T23:30:00Z',
    ),
    LatestStartTime: r.LatestStartTime
      ? toLocalDatetime(r.LatestStartTime as string)
      : '',
    Capacities: r.Capacities ?? '150',
    MaxOrderCount: r.MaxOrderCount ?? 4,
    MaxTotalTime: r.MaxTotalTime ?? 300,
    MaxTotalDistance: r.MaxTotalDistance ?? 200,
    StartDepotServiceTime: r.StartDepotServiceTime ?? 10,
    EndDepotServiceTime: r.EndDepotServiceTime ?? 15,
  };
}

function formToRoute(f: VehicleForm): VrpRoute {
  const r: VrpRoute = {
    Name: f.Name,
    StartDepotName: f.StartDepotName,
    EndDepotName: f.EndDepotName,
    EarliestStartTime: toUtcIso(f.EarliestStartTime),
    Capacities: f.Capacities,
    MaxOrderCount: f.MaxOrderCount,
    MaxTotalTime: f.MaxTotalTime,
    MaxTotalDistance: f.MaxTotalDistance,
    StartDepotServiceTime: f.StartDepotServiceTime,
    EndDepotServiceTime: f.EndDepotServiceTime,
  };
  if (f.LatestStartTime) r.LatestStartTime = toUtcIso(f.LatestStartTime);
  return r;
}

// ─── Passenger edit state type ────────────────────────────────────────────────
interface PassengerEditForm {
  id: string;
  Name: string;
  boardingTime: string;
  address: string;
  district: string;
  city: string;
  state: string;
  country: string;
  pinCode: string;
  longitude: number;
  latitude: number;
  ServiceTime: number;
  MaxViolationTime1: number;
  DeliveryQuantities: string;
  geocodedAddress: string;
}

function passengerToEditForm(p: PassengerOrder): PassengerEditForm {
  return {
    id: p.id,
    Name: p.Name,
    boardingTime: toLocalDatetime(p.boardingTime),
    address: '',
    district: '',
    city: '',
    state: '',
    country: 'India',
    pinCode: '',
    longitude: p.longitude,
    latitude: p.latitude,
    ServiceTime: p.ServiceTime,
    MaxViolationTime1: p.MaxViolationTime1,
    DeliveryQuantities: p.DeliveryQuantities,
    geocodedAddress: p.address,
  };
}

// ─── Reusable vehicle form UI ─────────────────────────────────────────────────
function VehicleFormUI({
  form,
  onChange,
  onSave,
  onCancel,
  saveLabel,
}: {
  form: VehicleForm;
  onChange: (f: VehicleForm) => void;
  onSave: () => void;
  onCancel: () => void;
  saveLabel: string;
}) {
  const set = (key: keyof VehicleForm, val: string | number) =>
    onChange({ ...form, [key]: val });
  return (
    <div className={styles.vehicleForm}>
      <div className={styles.formRow}>
        <label>Vehicle Name</label>
        <input
          className={styles.formInput}
          value={form.Name}
          placeholder="Van_04"
          onChange={(e) => set('Name', e.target.value)}
        />
      </div>
      <div className={styles.formRow2}>
        <div className={styles.formHalf}>
          <label>Start Depot</label>
          <input
            className={styles.formInput}
            value={form.StartDepotName}
            onChange={(e) => set('StartDepotName', e.target.value)}
          />
        </div>
        <div className={styles.formHalf}>
          <label>End Depot</label>
          <input
            className={styles.formInput}
            value={form.EndDepotName}
            onChange={(e) => set('EndDepotName', e.target.value)}
          />
        </div>
      </div>
      <div className={styles.formRow2}>
        <div className={styles.formHalf}>
          <label>Earliest Depart (local)</label>
          <input
            className={styles.formInput}
            type="datetime-local"
            value={form.EarliestStartTime}
            onChange={(e) => set('EarliestStartTime', e.target.value)}
          />
        </div>
        <div className={styles.formHalf}>
          <label>Latest Depart (local)</label>
          <input
            className={styles.formInput}
            type="datetime-local"
            value={form.LatestStartTime}
            onChange={(e) => set('LatestStartTime', e.target.value)}
          />
        </div>
      </div>
      <div className={styles.formRow2}>
        <div className={styles.formHalf}>
          <label>Capacity (kg)</label>
          <input
            className={styles.formInput}
            value={form.Capacities}
            onChange={(e) => set('Capacities', e.target.value)}
          />
        </div>
        <div className={styles.formHalf}>
          <label>Max Passengers</label>
          <input
            className={styles.formInput}
            type="number"
            min={1}
            value={form.MaxOrderCount}
            onChange={(e) => set('MaxOrderCount', Number(e.target.value))}
          />
        </div>
      </div>
      <div className={styles.formRow2}>
        <div className={styles.formHalf}>
          <label>Max Time (min)</label>
          <input
            className={styles.formInput}
            type="number"
            min={1}
            value={form.MaxTotalTime}
            onChange={(e) => set('MaxTotalTime', Number(e.target.value))}
          />
        </div>
        <div className={styles.formHalf}>
          <label>Max Distance (km)</label>
          <input
            className={styles.formInput}
            type="number"
            min={1}
            value={form.MaxTotalDistance}
            onChange={(e) => set('MaxTotalDistance', Number(e.target.value))}
          />
        </div>
      </div>
      <div className={styles.formRow2}>
        <div className={styles.formHalf}>
          <label>Start Svc Time (min)</label>
          <input
            className={styles.formInput}
            type="number"
            min={0}
            value={form.StartDepotServiceTime}
            onChange={(e) =>
              set('StartDepotServiceTime', Number(e.target.value))
            }
          />
        </div>
        <div className={styles.formHalf}>
          <label>End Svc Time (min)</label>
          <input
            className={styles.formInput}
            type="number"
            min={0}
            value={form.EndDepotServiceTime}
            onChange={(e) => set('EndDepotServiceTime', Number(e.target.value))}
          />
        </div>
      </div>
      <div className={styles.formActions}>
        <button className={styles.saveBtn} onClick={onSave}>
          {saveLabel}
        </button>
        <button className={styles.cancelBtn} onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}

// ─── Main panel component ─────────────────────────────────────────────────────
interface Props {
  token: string;
  onResult: (input: SolveVrpRequest, result: VrpSolveResult) => void;
  onLogout: () => void;
}

export default function SolvePanel({ token, onResult, onLogout }: Props) {
  const [depots, setDepots] = useState<VrpDepot[]>(DEFAULT_DEPOTS);
  const [showDepots, setShowDepots] = useState(false);
  const [addingDepot, setAddingDepot] = useState(false);
  const [newDepotForm, setNewDepotForm] = useState<DepotForm>({
    ...BLANK_DEPOT,
  });
  const [editingDepot, setEditingDepot] = useState<{
    idx: number;
    form: DepotForm;
  } | null>(null);

  const [routes, setRoutes] = useState<VrpRoute[]>(DEFAULT_ROUTES);
  const [showVehicles, setShowVehicles] = useState(false);
  const [addingVehicle, setAddingVehicle] = useState(false);
  const [newVehicleForm, setNewVehicleForm] = useState<VehicleForm>({
    ...BLANK_VEHICLE,
  });
  const [editingVehicle, setEditingVehicle] = useState<{
    idx: number;
    form: VehicleForm;
  } | null>(null);

  const [passengers, setPassengers] =
    useState<PassengerOrder[]>(DEFAULT_PASSENGERS);
  const [showPassengers, setShowPassengers] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingPassenger, setEditingPassenger] =
    useState<PassengerEditForm | null>(null);
  const [geocodeLoading, setGeocodeLoading] = useState(false);
  const [geocodeError, setGeocodeError] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<VrpSolveResult | null>(null);
  const [lastInput, setLastInput] = useState<SolveVrpRequest | null>(null);

  function addDepot() {
    if (
      !newDepotForm.Name.trim() ||
      !newDepotForm.longitude ||
      !newDepotForm.latitude
    )
      return;
    setDepots((prev) => [...prev, formToDepot(newDepotForm)]);
    setAddingDepot(false);
    setNewDepotForm({ ...BLANK_DEPOT });
  }
  function saveEditDepot() {
    if (!editingDepot) return;
    setDepots((prev) =>
      prev.map((d, i) =>
        i === editingDepot.idx ? formToDepot(editingDepot.form) : d,
      ),
    );
    setEditingDepot(null);
  }
  function removeDepot(idx: number) {
    setDepots((prev) => prev.filter((_, i) => i !== idx));
  }

  function addVehicle() {
    if (!newVehicleForm.Name.trim()) return;
    setRoutes((prev) => [...prev, formToRoute(newVehicleForm)]);
    setAddingVehicle(false);
    setNewVehicleForm({ ...BLANK_VEHICLE });
  }
  function saveEditVehicle() {
    if (!editingVehicle) return;
    setRoutes((prev) =>
      prev.map((r, i) =>
        i === editingVehicle.idx ? formToRoute(editingVehicle.form) : r,
      ),
    );
    setEditingVehicle(null);
  }
  function removeVehicle(idx: number) {
    setRoutes((prev) => prev.filter((_, i) => i !== idx));
  }

  function handleAddPassenger(order: PassengerOrder) {
    setPassengers((prev) => [...prev, order]);
    setShowAddForm(false);
  }
  function handleRemovePassenger(id: string) {
    setPassengers((prev) => prev.filter((p) => p.id !== id));
  }
  function startEditPassenger(p: PassengerOrder) {
    setEditingPassenger(passengerToEditForm(p));
    setShowAddForm(false);
    setGeocodeError(null);
  }

  async function geocodePassengerEdit() {
    if (!editingPassenger) return;
    const { address, district, city, state, country, pinCode } =
      editingPassenger;
    if (!address || !city || !state) {
      setGeocodeError('Address, City and State are required.');
      return;
    }
    setGeocodeLoading(true);
    setGeocodeError(null);
    try {
      const res = await geocodeAddress(token, {
        address,
        district,
        city,
        state,
        country,
        pinCode,
      });
      setEditingPassenger(
        (p) =>
          p && {
            ...p,
            longitude: res.longitude,
            latitude: res.latitude,
            geocodedAddress: res.address,
          },
      );
    } catch {
      setGeocodeError('Could not geocode. Try being more specific.');
    } finally {
      setGeocodeLoading(false);
    }
  }

  function saveEditPassenger() {
    if (!editingPassenger) return;
    const updated: PassengerOrder = {
      id: editingPassenger.id,
      Name: editingPassenger.Name,
      address: editingPassenger.geocodedAddress,
      longitude: editingPassenger.longitude,
      latitude: editingPassenger.latitude,
      boardingTime: toUtcIso(editingPassenger.boardingTime),
      ServiceTime: editingPassenger.ServiceTime,
      MaxViolationTime1: editingPassenger.MaxViolationTime1,
      DeliveryQuantities: editingPassenger.DeliveryQuantities,
    };
    setPassengers((prev) =>
      prev.map((p) => (p.id === updated.id ? updated : p)),
    );
    setEditingPassenger(null);
  }

  async function handleSolve() {
    if (passengers.length === 0) {
      setError('Add at least one passenger.');
      return;
    }
    if (routes.length === 0) {
      setError('Add at least one vehicle.');
      return;
    }
    setError(null);
    setLoading(true);
    const payload: SolveVrpRequest = {
      orders: passengers.map((p) => ({
        Name: p.Name,
        longitude: p.longitude,
        latitude: p.latitude,
        ServiceTime: p.ServiceTime,
        boardingTime: p.boardingTime,
        MaxViolationTime1: p.MaxViolationTime1,
        DeliveryQuantities: p.DeliveryQuantities,
      })),
      depots,
      routes,
      async: false,
    };
    try {
      const res = await solveVrp(token, payload);
      setResult(res);
      setLastInput(payload);
      onResult(payload, res);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'VRP solve failed.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <aside className={styles.panel}>
      <div className={styles.header}>
        <div className={styles.brand}>
          <svg width="24" height="24" viewBox="0 0 40 40" fill="none">
            <rect width="40" height="40" rx="10" fill="#4A90D9" />
            <path
              d="M12 28L20 12L28 28"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M15 23H25"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          <span className={styles.brandName}>Dropty</span>
        </div>
        <button className={styles.logoutBtn} onClick={onLogout}>
          Sign out
        </button>
      </div>

      <div className={styles.body}>
        {/* Depots */}
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Depots ({depots.length})</h2>
            <div className={styles.headerBtns}>
              <button
                className={styles.addToggle}
                onClick={() => {
                  setAddingDepot((v) => !v);
                  setEditingDepot(null);
                }}
              >
                {addingDepot ? 'Cancel' : '+ Add'}
              </button>
              <button
                className={styles.collapseBtn}
                onClick={() => setShowDepots((v) => !v)}
              >
                {showDepots ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>
          {addingDepot && (
            <DepotFormUI
              form={newDepotForm}
              onChange={setNewDepotForm}
              onSave={addDepot}
              onCancel={() => setAddingDepot(false)}
              saveLabel="Add Depot"
            />
          )}
          {showDepots && (
            <div className={styles.vehicleList}>
              {depots.map((d, idx) => (
                <div key={d.Name + idx} className={styles.vehicleRow}>
                  {editingDepot?.idx === idx ? (
                    <DepotFormUI
                      form={editingDepot.form}
                      onChange={(f) => setEditingDepot({ idx, form: f })}
                      onSave={saveEditDepot}
                      onCancel={() => setEditingDepot(null)}
                      saveLabel="Save"
                    />
                  ) : (
                    <>
                      <div className={styles.vehicleInfo}>
                        <span className={styles.vehicleName}>{d.Name}</span>
                        <span className={styles.vehicleMeta}>
                          {d.longitude}, {d.latitude}
                        </span>
                        {d.TimeWindowStart1 && (
                          <span className={styles.vehicleMeta}>
                            {formatIST(d.TimeWindowStart1)} &ndash;{' '}
                            {d.TimeWindowEnd1
                              ? formatIST(d.TimeWindowEnd1)
                              : '?'}{' '}
                            IST
                          </span>
                        )}
                      </div>
                      <div className={styles.rowActions}>
                        <button
                          className={styles.editBtn}
                          onClick={() => {
                            setEditingDepot({ idx, form: depotToForm(d) });
                            setAddingDepot(false);
                          }}
                        >
                          Edit
                        </button>
                        <button
                          className={styles.removeBtn}
                          onClick={() => removeDepot(idx)}
                        >
                          x
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
              {depots.length === 0 && (
                <p className={styles.emptyMsg}>No depots. Add at least one.</p>
              )}
            </div>
          )}
        </div>

        {/* Vehicles */}
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Vehicles ({routes.length})</h2>
            <div className={styles.headerBtns}>
              <button
                className={styles.addToggle}
                onClick={() => {
                  setAddingVehicle((v) => !v);
                  setEditingVehicle(null);
                }}
              >
                {addingVehicle ? 'Cancel' : '+ Add'}
              </button>
              <button
                className={styles.collapseBtn}
                onClick={() => setShowVehicles((v) => !v)}
              >
                {showVehicles ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>
          {addingVehicle && (
            <VehicleFormUI
              form={newVehicleForm}
              onChange={setNewVehicleForm}
              onSave={addVehicle}
              onCancel={() => setAddingVehicle(false)}
              saveLabel="Add Vehicle"
            />
          )}
          {showVehicles && (
            <div className={styles.vehicleList}>
              {routes.map((r, idx) => (
                <div key={r.Name + idx} className={styles.vehicleRow}>
                  {editingVehicle?.idx === idx ? (
                    <VehicleFormUI
                      form={editingVehicle.form}
                      onChange={(f) => setEditingVehicle({ idx, form: f })}
                      onSave={saveEditVehicle}
                      onCancel={() => setEditingVehicle(null)}
                      saveLabel="Save"
                    />
                  ) : (
                    <>
                      <div className={styles.vehicleInfo}>
                        <span className={styles.vehicleName}>{r.Name}</span>
                        <span className={styles.vehicleMeta}>
                          {formatIST(r.EarliestStartTime ?? '')} IST &middot;{' '}
                          {r.Capacities} kg &middot; {r.MaxOrderCount} pax
                          &middot; {r.MaxTotalTime} min
                        </span>
                        <span className={styles.vehicleMeta}>
                          {r.StartDepotName} &rarr; {r.EndDepotName}
                        </span>
                      </div>
                      <div className={styles.rowActions}>
                        <button
                          className={styles.editBtn}
                          onClick={() => {
                            setEditingVehicle({ idx, form: routeToForm(r) });
                            setAddingVehicle(false);
                          }}
                        >
                          Edit
                        </button>
                        <button
                          className={styles.removeBtn}
                          onClick={() => removeVehicle(idx)}
                        >
                          x
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Passengers */}
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>
              Passengers ({passengers.length})
            </h2>
            <div className={styles.headerBtns}>
              <button
                className={styles.addToggle}
                onClick={() => {
                  setShowAddForm((v) => !v);
                  setEditingPassenger(null);
                }}
              >
                {showAddForm ? 'Cancel' : '+ Add'}
              </button>
              <button
                className={styles.collapseBtn}
                onClick={() => setShowPassengers((v) => !v)}
              >
                {showPassengers ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>
          {showAddForm && (
            <AddressForm token={token} onAdd={handleAddPassenger} />
          )}

          {editingPassenger && (
            <div className={styles.vehicleForm}>
              <h3 className={styles.editFormTitle}>Edit Passenger</h3>
              <div className={styles.formRow2}>
                <div className={styles.formHalf}>
                  <label>Name</label>
                  <input
                    className={styles.formInput}
                    value={editingPassenger.Name}
                    onChange={(e) =>
                      setEditingPassenger(
                        (p) => p && { ...p, Name: e.target.value },
                      )
                    }
                  />
                </div>
                <div className={styles.formHalf}>
                  <label>Boarding Time (local)</label>
                  <input
                    className={styles.formInput}
                    type="datetime-local"
                    value={editingPassenger.boardingTime}
                    onChange={(e) =>
                      setEditingPassenger(
                        (p) => p && { ...p, boardingTime: e.target.value },
                      )
                    }
                  />
                </div>
              </div>
              <div className={styles.formRow}>
                <label>Street / Block / Flat</label>
                <input
                  className={styles.formInput}
                  value={editingPassenger.address}
                  placeholder="e.g. A-12, Sector 18"
                  onChange={(e) =>
                    setEditingPassenger(
                      (p) => p && { ...p, address: e.target.value },
                    )
                  }
                />
              </div>
              <div className={styles.formRow2}>
                <div className={styles.formHalf}>
                  <label>District</label>
                  <input
                    className={styles.formInput}
                    value={editingPassenger.district}
                    placeholder="e.g. Gautam Buddha Nagar"
                    onChange={(e) =>
                      setEditingPassenger(
                        (p) => p && { ...p, district: e.target.value },
                      )
                    }
                  />
                </div>
                <div className={styles.formHalf}>
                  <label>City</label>
                  <input
                    className={styles.formInput}
                    value={editingPassenger.city}
                    placeholder="e.g. Noida"
                    onChange={(e) =>
                      setEditingPassenger(
                        (p) => p && { ...p, city: e.target.value },
                      )
                    }
                  />
                </div>
              </div>
              <div className={styles.formRow2}>
                <div className={styles.formHalf}>
                  <label>State</label>
                  <input
                    className={styles.formInput}
                    value={editingPassenger.state}
                    placeholder="e.g. Uttar Pradesh"
                    onChange={(e) =>
                      setEditingPassenger(
                        (p) => p && { ...p, state: e.target.value },
                      )
                    }
                  />
                </div>
                <div className={styles.formHalf}>
                  <label>Pin Code</label>
                  <input
                    className={styles.formInput}
                    value={editingPassenger.pinCode}
                    placeholder="e.g. 201301"
                    onChange={(e) =>
                      setEditingPassenger(
                        (p) => p && { ...p, pinCode: e.target.value },
                      )
                    }
                  />
                </div>
              </div>
              {geocodeError && <p className={styles.error}>{geocodeError}</p>}
              {editingPassenger.geocodedAddress && (
                <div className={styles.geocodedBanner}>
                  <div>
                    <p className={styles.geocodedAddr}>
                      {editingPassenger.geocodedAddress}
                    </p>
                    <p className={styles.geocodedCoords}>
                      {editingPassenger.latitude.toFixed(5)}N,{' '}
                      {editingPassenger.longitude.toFixed(5)}E
                    </p>
                  </div>
                </div>
              )}
              <div className={styles.formActions}>
                <button
                  className={styles.geocodeEditBtn}
                  onClick={geocodePassengerEdit}
                  disabled={geocodeLoading}
                >
                  {geocodeLoading ? 'Locating...' : 'Geocode'}
                </button>
                <button className={styles.saveBtn} onClick={saveEditPassenger}>
                  Save
                </button>
                <button
                  className={styles.cancelBtn}
                  onClick={() => setEditingPassenger(null)}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {showPassengers && (
            <div className={styles.passengerList}>
              {passengers.map((p, idx) => (
                <div key={p.id} className={styles.passengerRow}>
                  <span className={styles.passengerIdx}>{idx + 1}</span>
                  <div className={styles.passengerInfo}>
                    <span className={styles.passengerName}>{p.Name}</span>
                    <span className={styles.passengerAddr}>{p.address}</span>
                    <span className={styles.passengerTime}>
                      {formatIST(p.boardingTime)} IST
                    </span>
                  </div>
                  <div className={styles.rowActions}>
                    <button
                      className={styles.editBtn}
                      onClick={() => startEditPassenger(p)}
                    >
                      Edit
                    </button>
                    <button
                      className={styles.removeBtn}
                      onClick={() => handleRemovePassenger(p.id)}
                    >
                      x
                    </button>
                  </div>
                </div>
              ))}
              {passengers.length === 0 && (
                <p className={styles.emptyMsg}>No passengers added yet.</p>
              )}
            </div>
          )}
        </div>

        {/* Solve */}
        <div className={styles.section}>
          {error && <p className={styles.error}>{error}</p>}
          <button
            className={styles.solveBtn}
            onClick={handleSolve}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className={styles.spinner} /> Solving...
              </>
            ) : (
              'Solve Route'
            )}
          </button>
        </div>

        {result && lastInput && (
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Results</h2>
            <RouteResults result={result} />
          </div>
        )}
      </div>
    </aside>
  );
}
