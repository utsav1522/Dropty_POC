"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = SolvePanel;
const react_1 = require("react");
const client_1 = require("../api/client");
const geocode_1 = require("../api/geocode");
const RouteResults_1 = __importDefault(require("./RouteResults"));
const AddressForm_1 = __importDefault(require("./AddressForm"));
const SolvePanel_module_css_1 = __importDefault(require("./SolvePanel.module.css"));
const DEFAULT_DEPOTS = [
    {
        Name: 'Dropty_Warehouse',
        longitude: 77.3744,
        latitude: 28.6275,
        TimeWindowStart1: '2026-05-15T23:30:00Z',
        TimeWindowEnd1: '2026-05-16T12:00:00Z',
    },
    {
        Name: 'IGI_Airport_T3',
        longitude: 77.1025,
        latitude: 28.5562,
        TimeWindowStart1: '2026-05-15T23:30:00Z',
        TimeWindowEnd1: '2026-05-16T12:00:00Z',
    },
];
const DEFAULT_ROUTES = [
    {
        Name: 'Van_01',
        StartDepotName: 'Dropty_Warehouse',
        EndDepotName: 'IGI_Airport_T3',
        EarliestStartTime: '2026-05-15T23:30:00Z',
        LatestStartTime: '2026-05-16T00:30:00Z',
        Capacities: '150',
        MaxOrderCount: 4,
        MaxTotalTime: 300,
        MaxTotalDistance: 200,
        StartDepotServiceTime: 10,
        EndDepotServiceTime: 15,
    },
    {
        Name: 'Van_02',
        StartDepotName: 'Dropty_Warehouse',
        EndDepotName: 'IGI_Airport_T3',
        EarliestStartTime: '2026-05-16T00:00:00Z',
        LatestStartTime: '2026-05-16T01:00:00Z',
        Capacities: '150',
        MaxOrderCount: 4,
        MaxTotalTime: 300,
        MaxTotalDistance: 200,
        StartDepotServiceTime: 10,
        EndDepotServiceTime: 15,
    },
    {
        Name: 'Van_03',
        StartDepotName: 'Dropty_Warehouse',
        EndDepotName: 'IGI_Airport_T3',
        EarliestStartTime: '2026-05-16T00:30:00Z',
        LatestStartTime: '2026-05-16T01:30:00Z',
        Capacities: '150',
        MaxOrderCount: 4,
        MaxTotalTime: 300,
        MaxTotalDistance: 200,
        StartDepotServiceTime: 10,
        EndDepotServiceTime: 15,
    },
];
const DEFAULT_PASSENGERS = [
    {
        id: '1',
        Name: 'Cust_001',
        address: 'Connaught Place, New Delhi, Delhi',
        longitude: 77.2167,
        latitude: 28.6328,
        boardingTime: '2026-05-16T06:00:00Z',
        ServiceTime: 5,
        MaxViolationTime1: 30,
        DeliveryQuantities: '1',
    },
    {
        id: '2',
        Name: 'Cust_002',
        address: 'Dwarka Sector 12, New Delhi, Delhi',
        longitude: 77.0955,
        latitude: 28.6304,
        boardingTime: '2026-05-16T06:10:00Z',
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
        boardingTime: '2026-05-16T06:20:00Z',
        ServiceTime: 5,
        MaxViolationTime1: 30,
        DeliveryQuantities: '1',
    },
    {
        id: '4',
        Name: 'Cust_004',
        address: 'Sector 29, Gurugram, Haryana',
        longitude: 77.1855,
        latitude: 28.5008,
        boardingTime: '2026-05-16T06:30:00Z',
        ServiceTime: 5,
        MaxViolationTime1: 30,
        DeliveryQuantities: '1',
    },
    {
        id: '5',
        Name: 'Cust_005',
        address: 'Sector 15, Faridabad, Haryana',
        longitude: 77.3101,
        latitude: 28.4728,
        boardingTime: '2026-05-16T06:40:00Z',
        ServiceTime: 5,
        MaxViolationTime1: 30,
        DeliveryQuantities: '1',
    },
    {
        id: '6',
        Name: 'Cust_006',
        address: 'Palam, South West Delhi, Delhi',
        longitude: 77.0669,
        latitude: 28.4817,
        boardingTime: '2026-05-16T06:50:00Z',
        ServiceTime: 5,
        MaxViolationTime1: 30,
        DeliveryQuantities: '1',
    },
    {
        id: '7',
        Name: 'Cust_007',
        address: 'Sector 62, Noida, Uttar Pradesh',
        longitude: 77.4126,
        latitude: 28.6304,
        boardingTime: '2026-05-16T07:00:00Z',
        ServiceTime: 5,
        MaxViolationTime1: 30,
        DeliveryQuantities: '1',
    },
    {
        id: '8',
        Name: 'Cust_008',
        address: 'Loni, Ghaziabad, Uttar Pradesh',
        longitude: 77.2847,
        latitude: 28.7041,
        boardingTime: '2026-05-16T07:10:00Z',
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
        boardingTime: '2026-05-16T07:20:00Z',
        ServiceTime: 5,
        MaxViolationTime1: 30,
        DeliveryQuantities: '1',
    },
    {
        id: '10',
        Name: 'Cust_010',
        address: 'Uttam Nagar, West Delhi, Delhi',
        longitude: 77.0299,
        latitude: 28.6539,
        boardingTime: '2026-05-16T07:30:00Z',
        ServiceTime: 5,
        MaxViolationTime1: 30,
        DeliveryQuantities: '1',
    },
];
function toLocalDatetime(utcIso) {
    const d = new Date(utcIso);
    const p = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}
function toUtcIso(local) {
    return new Date(local).toISOString();
}
function formatIST(utcIso) {
    return new Date(utcIso).toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
    });
}
const BLANK_DEPOT = {
    Name: '',
    longitude: '',
    latitude: '',
    TimeWindowStart1: '2026-05-15T23:30',
    TimeWindowEnd1: '2026-05-16T12:00',
};
function depotToForm(d) {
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
function formToDepot(f) {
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
function DepotFormUI({ form, onChange, onSave, onCancel, saveLabel, }) {
    const set = (key, val) => onChange({ ...form, [key]: val });
    return (<div className={SolvePanel_module_css_1.default.vehicleForm}>
      <div className={SolvePanel_module_css_1.default.formRow}>
        <label>Depot Name</label>
        <input className={SolvePanel_module_css_1.default.formInput} value={form.Name} placeholder="e.g. Main_Depot" onChange={(e) => set('Name', e.target.value)}/>
      </div>
      <div className={SolvePanel_module_css_1.default.formRow2}>
        <div className={SolvePanel_module_css_1.default.formHalf}>
          <label>Longitude</label>
          <input className={SolvePanel_module_css_1.default.formInput} type="number" step="any" value={form.longitude} placeholder="e.g. 77.3744" onChange={(e) => set('longitude', e.target.value)}/>
        </div>
        <div className={SolvePanel_module_css_1.default.formHalf}>
          <label>Latitude</label>
          <input className={SolvePanel_module_css_1.default.formInput} type="number" step="any" value={form.latitude} placeholder="e.g. 28.6275" onChange={(e) => set('latitude', e.target.value)}/>
        </div>
      </div>
      <div className={SolvePanel_module_css_1.default.formRow2}>
        <div className={SolvePanel_module_css_1.default.formHalf}>
          <label>Open (local)</label>
          <input className={SolvePanel_module_css_1.default.formInput} type="datetime-local" value={form.TimeWindowStart1} onChange={(e) => set('TimeWindowStart1', e.target.value)}/>
        </div>
        <div className={SolvePanel_module_css_1.default.formHalf}>
          <label>Close (local)</label>
          <input className={SolvePanel_module_css_1.default.formInput} type="datetime-local" value={form.TimeWindowEnd1} onChange={(e) => set('TimeWindowEnd1', e.target.value)}/>
        </div>
      </div>
      <div className={SolvePanel_module_css_1.default.formActions}>
        <button className={SolvePanel_module_css_1.default.saveBtn} onClick={onSave}>
          {saveLabel}
        </button>
        <button className={SolvePanel_module_css_1.default.cancelBtn} onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>);
}
const BLANK_VEHICLE = {
    Name: '',
    StartDepotName: 'Dropty_Warehouse',
    EndDepotName: 'IGI_Airport_T3',
    EarliestStartTime: '2026-05-15T23:30',
    LatestStartTime: '2026-05-16T00:30',
    Capacities: '150',
    MaxOrderCount: 4,
    MaxTotalTime: 300,
    MaxTotalDistance: 200,
    StartDepotServiceTime: 10,
    EndDepotServiceTime: 15,
};
function routeToForm(r) {
    return {
        Name: r.Name,
        StartDepotName: r.StartDepotName,
        EndDepotName: r.EndDepotName,
        EarliestStartTime: toLocalDatetime(r.EarliestStartTime ?? '2026-05-15T23:30:00Z'),
        LatestStartTime: r.LatestStartTime
            ? toLocalDatetime(r.LatestStartTime)
            : '',
        Capacities: r.Capacities ?? '150',
        MaxOrderCount: r.MaxOrderCount ?? 4,
        MaxTotalTime: r.MaxTotalTime ?? 300,
        MaxTotalDistance: r.MaxTotalDistance ?? 200,
        StartDepotServiceTime: r.StartDepotServiceTime ?? 10,
        EndDepotServiceTime: r.EndDepotServiceTime ?? 15,
    };
}
function formToRoute(f) {
    const r = {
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
    if (f.LatestStartTime)
        r.LatestStartTime = toUtcIso(f.LatestStartTime);
    return r;
}
function passengerToEditForm(p) {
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
function VehicleFormUI({ form, onChange, onSave, onCancel, saveLabel, }) {
    const set = (key, val) => onChange({ ...form, [key]: val });
    return (<div className={SolvePanel_module_css_1.default.vehicleForm}>
      <div className={SolvePanel_module_css_1.default.formRow}>
        <label>Vehicle Name</label>
        <input className={SolvePanel_module_css_1.default.formInput} value={form.Name} placeholder="Van_04" onChange={(e) => set('Name', e.target.value)}/>
      </div>
      <div className={SolvePanel_module_css_1.default.formRow2}>
        <div className={SolvePanel_module_css_1.default.formHalf}>
          <label>Start Depot</label>
          <input className={SolvePanel_module_css_1.default.formInput} value={form.StartDepotName} onChange={(e) => set('StartDepotName', e.target.value)}/>
        </div>
        <div className={SolvePanel_module_css_1.default.formHalf}>
          <label>End Depot</label>
          <input className={SolvePanel_module_css_1.default.formInput} value={form.EndDepotName} onChange={(e) => set('EndDepotName', e.target.value)}/>
        </div>
      </div>
      <div className={SolvePanel_module_css_1.default.formRow2}>
        <div className={SolvePanel_module_css_1.default.formHalf}>
          <label>Earliest Depart (local)</label>
          <input className={SolvePanel_module_css_1.default.formInput} type="datetime-local" value={form.EarliestStartTime} onChange={(e) => set('EarliestStartTime', e.target.value)}/>
        </div>
        <div className={SolvePanel_module_css_1.default.formHalf}>
          <label>Latest Depart (local)</label>
          <input className={SolvePanel_module_css_1.default.formInput} type="datetime-local" value={form.LatestStartTime} onChange={(e) => set('LatestStartTime', e.target.value)}/>
        </div>
      </div>
      <div className={SolvePanel_module_css_1.default.formRow2}>
        <div className={SolvePanel_module_css_1.default.formHalf}>
          <label>Capacity (kg)</label>
          <input className={SolvePanel_module_css_1.default.formInput} value={form.Capacities} onChange={(e) => set('Capacities', e.target.value)}/>
        </div>
        <div className={SolvePanel_module_css_1.default.formHalf}>
          <label>Max Passengers</label>
          <input className={SolvePanel_module_css_1.default.formInput} type="number" min={1} value={form.MaxOrderCount} onChange={(e) => set('MaxOrderCount', Number(e.target.value))}/>
        </div>
      </div>
      <div className={SolvePanel_module_css_1.default.formRow2}>
        <div className={SolvePanel_module_css_1.default.formHalf}>
          <label>Max Time (min)</label>
          <input className={SolvePanel_module_css_1.default.formInput} type="number" min={1} value={form.MaxTotalTime} onChange={(e) => set('MaxTotalTime', Number(e.target.value))}/>
        </div>
        <div className={SolvePanel_module_css_1.default.formHalf}>
          <label>Max Distance (km)</label>
          <input className={SolvePanel_module_css_1.default.formInput} type="number" min={1} value={form.MaxTotalDistance} onChange={(e) => set('MaxTotalDistance', Number(e.target.value))}/>
        </div>
      </div>
      <div className={SolvePanel_module_css_1.default.formRow2}>
        <div className={SolvePanel_module_css_1.default.formHalf}>
          <label>Start Svc Time (min)</label>
          <input className={SolvePanel_module_css_1.default.formInput} type="number" min={0} value={form.StartDepotServiceTime} onChange={(e) => set('StartDepotServiceTime', Number(e.target.value))}/>
        </div>
        <div className={SolvePanel_module_css_1.default.formHalf}>
          <label>End Svc Time (min)</label>
          <input className={SolvePanel_module_css_1.default.formInput} type="number" min={0} value={form.EndDepotServiceTime} onChange={(e) => set('EndDepotServiceTime', Number(e.target.value))}/>
        </div>
      </div>
      <div className={SolvePanel_module_css_1.default.formActions}>
        <button className={SolvePanel_module_css_1.default.saveBtn} onClick={onSave}>
          {saveLabel}
        </button>
        <button className={SolvePanel_module_css_1.default.cancelBtn} onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>);
}
function SolvePanel({ token, onResult, onLogout }) {
    const [depots, setDepots] = (0, react_1.useState)(DEFAULT_DEPOTS);
    const [showDepots, setShowDepots] = (0, react_1.useState)(false);
    const [addingDepot, setAddingDepot] = (0, react_1.useState)(false);
    const [newDepotForm, setNewDepotForm] = (0, react_1.useState)({
        ...BLANK_DEPOT,
    });
    const [editingDepot, setEditingDepot] = (0, react_1.useState)(null);
    const [routes, setRoutes] = (0, react_1.useState)(DEFAULT_ROUTES);
    const [showVehicles, setShowVehicles] = (0, react_1.useState)(false);
    const [addingVehicle, setAddingVehicle] = (0, react_1.useState)(false);
    const [newVehicleForm, setNewVehicleForm] = (0, react_1.useState)({
        ...BLANK_VEHICLE,
    });
    const [editingVehicle, setEditingVehicle] = (0, react_1.useState)(null);
    const [passengers, setPassengers] = (0, react_1.useState)(DEFAULT_PASSENGERS);
    const [showPassengers, setShowPassengers] = (0, react_1.useState)(true);
    const [showAddForm, setShowAddForm] = (0, react_1.useState)(false);
    const [editingPassenger, setEditingPassenger] = (0, react_1.useState)(null);
    const [geocodeLoading, setGeocodeLoading] = (0, react_1.useState)(false);
    const [geocodeError, setGeocodeError] = (0, react_1.useState)(null);
    const [loading, setLoading] = (0, react_1.useState)(false);
    const [error, setError] = (0, react_1.useState)(null);
    const [result, setResult] = (0, react_1.useState)(null);
    const [lastInput, setLastInput] = (0, react_1.useState)(null);
    function addDepot() {
        if (!newDepotForm.Name.trim() ||
            !newDepotForm.longitude ||
            !newDepotForm.latitude)
            return;
        setDepots((prev) => [...prev, formToDepot(newDepotForm)]);
        setAddingDepot(false);
        setNewDepotForm({ ...BLANK_DEPOT });
    }
    function saveEditDepot() {
        if (!editingDepot)
            return;
        setDepots((prev) => prev.map((d, i) => i === editingDepot.idx ? formToDepot(editingDepot.form) : d));
        setEditingDepot(null);
    }
    function removeDepot(idx) {
        setDepots((prev) => prev.filter((_, i) => i !== idx));
    }
    function addVehicle() {
        if (!newVehicleForm.Name.trim())
            return;
        setRoutes((prev) => [...prev, formToRoute(newVehicleForm)]);
        setAddingVehicle(false);
        setNewVehicleForm({ ...BLANK_VEHICLE });
    }
    function saveEditVehicle() {
        if (!editingVehicle)
            return;
        setRoutes((prev) => prev.map((r, i) => i === editingVehicle.idx ? formToRoute(editingVehicle.form) : r));
        setEditingVehicle(null);
    }
    function removeVehicle(idx) {
        setRoutes((prev) => prev.filter((_, i) => i !== idx));
    }
    function handleAddPassenger(order) {
        setPassengers((prev) => [...prev, order]);
        setShowAddForm(false);
    }
    function handleRemovePassenger(id) {
        setPassengers((prev) => prev.filter((p) => p.id !== id));
    }
    function startEditPassenger(p) {
        setEditingPassenger(passengerToEditForm(p));
        setShowAddForm(false);
        setGeocodeError(null);
    }
    async function geocodePassengerEdit() {
        if (!editingPassenger)
            return;
        const { address, district, city, state, country, pinCode } = editingPassenger;
        if (!address || !city || !state) {
            setGeocodeError('Address, City and State are required.');
            return;
        }
        setGeocodeLoading(true);
        setGeocodeError(null);
        try {
            const res = await (0, geocode_1.geocodeAddress)(token, {
                address,
                district,
                city,
                state,
                country,
                pinCode,
            });
            setEditingPassenger((p) => p && {
                ...p,
                longitude: res.longitude,
                latitude: res.latitude,
                geocodedAddress: res.address,
            });
        }
        catch {
            setGeocodeError('Could not geocode. Try being more specific.');
        }
        finally {
            setGeocodeLoading(false);
        }
    }
    function saveEditPassenger() {
        if (!editingPassenger)
            return;
        const updated = {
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
        setPassengers((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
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
        const payload = {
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
            const res = await (0, client_1.solveVrp)(token, payload);
            setResult(res);
            setLastInput(payload);
            onResult(payload, res);
        }
        catch (err) {
            setError(err instanceof Error ? err.message : 'VRP solve failed.');
        }
        finally {
            setLoading(false);
        }
    }
    return (<aside className={SolvePanel_module_css_1.default.panel}>
      <div className={SolvePanel_module_css_1.default.header}>
        <div className={SolvePanel_module_css_1.default.brand}>
          <svg width="24" height="24" viewBox="0 0 40 40" fill="none">
            <rect width="40" height="40" rx="10" fill="#4A90D9"/>
            <path d="M12 28L20 12L28 28" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M15 23H25" stroke="white" strokeWidth="3" strokeLinecap="round"/>
          </svg>
          <span className={SolvePanel_module_css_1.default.brandName}>Dropty</span>
        </div>
        <button className={SolvePanel_module_css_1.default.logoutBtn} onClick={onLogout}>
          Sign out
        </button>
      </div>

      <div className={SolvePanel_module_css_1.default.body}>
        
        <div className={SolvePanel_module_css_1.default.section}>
          <div className={SolvePanel_module_css_1.default.sectionHeader}>
            <h2 className={SolvePanel_module_css_1.default.sectionTitle}>Depots ({depots.length})</h2>
            <div className={SolvePanel_module_css_1.default.headerBtns}>
              <button className={SolvePanel_module_css_1.default.addToggle} onClick={() => {
            setAddingDepot((v) => !v);
            setEditingDepot(null);
        }}>
                {addingDepot ? 'Cancel' : '+ Add'}
              </button>
              <button className={SolvePanel_module_css_1.default.collapseBtn} onClick={() => setShowDepots((v) => !v)}>
                {showDepots ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>
          {addingDepot && (<DepotFormUI form={newDepotForm} onChange={setNewDepotForm} onSave={addDepot} onCancel={() => setAddingDepot(false)} saveLabel="Add Depot"/>)}
          {showDepots && (<div className={SolvePanel_module_css_1.default.vehicleList}>
              {depots.map((d, idx) => (<div key={d.Name + idx} className={SolvePanel_module_css_1.default.vehicleRow}>
                  {editingDepot?.idx === idx ? (<DepotFormUI form={editingDepot.form} onChange={(f) => setEditingDepot({ idx, form: f })} onSave={saveEditDepot} onCancel={() => setEditingDepot(null)} saveLabel="Save"/>) : (<>
                      <div className={SolvePanel_module_css_1.default.vehicleInfo}>
                        <span className={SolvePanel_module_css_1.default.vehicleName}>{d.Name}</span>
                        <span className={SolvePanel_module_css_1.default.vehicleMeta}>
                          {d.longitude}, {d.latitude}
                        </span>
                        {d.TimeWindowStart1 && (<span className={SolvePanel_module_css_1.default.vehicleMeta}>
                            {formatIST(d.TimeWindowStart1)} &ndash;{' '}
                            {d.TimeWindowEnd1
                            ? formatIST(d.TimeWindowEnd1)
                            : '?'}{' '}
                            IST
                          </span>)}
                      </div>
                      <div className={SolvePanel_module_css_1.default.rowActions}>
                        <button className={SolvePanel_module_css_1.default.editBtn} onClick={() => {
                        setEditingDepot({ idx, form: depotToForm(d) });
                        setAddingDepot(false);
                    }}>
                          Edit
                        </button>
                        <button className={SolvePanel_module_css_1.default.removeBtn} onClick={() => removeDepot(idx)}>
                          x
                        </button>
                      </div>
                    </>)}
                </div>))}
              {depots.length === 0 && (<p className={SolvePanel_module_css_1.default.emptyMsg}>No depots. Add at least one.</p>)}
            </div>)}
        </div>

        
        <div className={SolvePanel_module_css_1.default.section}>
          <div className={SolvePanel_module_css_1.default.sectionHeader}>
            <h2 className={SolvePanel_module_css_1.default.sectionTitle}>Vehicles ({routes.length})</h2>
            <div className={SolvePanel_module_css_1.default.headerBtns}>
              <button className={SolvePanel_module_css_1.default.addToggle} onClick={() => {
            setAddingVehicle((v) => !v);
            setEditingVehicle(null);
        }}>
                {addingVehicle ? 'Cancel' : '+ Add'}
              </button>
              <button className={SolvePanel_module_css_1.default.collapseBtn} onClick={() => setShowVehicles((v) => !v)}>
                {showVehicles ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>
          {addingVehicle && (<VehicleFormUI form={newVehicleForm} onChange={setNewVehicleForm} onSave={addVehicle} onCancel={() => setAddingVehicle(false)} saveLabel="Add Vehicle"/>)}
          {showVehicles && (<div className={SolvePanel_module_css_1.default.vehicleList}>
              {routes.map((r, idx) => (<div key={r.Name + idx} className={SolvePanel_module_css_1.default.vehicleRow}>
                  {editingVehicle?.idx === idx ? (<VehicleFormUI form={editingVehicle.form} onChange={(f) => setEditingVehicle({ idx, form: f })} onSave={saveEditVehicle} onCancel={() => setEditingVehicle(null)} saveLabel="Save"/>) : (<>
                      <div className={SolvePanel_module_css_1.default.vehicleInfo}>
                        <span className={SolvePanel_module_css_1.default.vehicleName}>{r.Name}</span>
                        <span className={SolvePanel_module_css_1.default.vehicleMeta}>
                          {formatIST(r.EarliestStartTime ?? '')} IST &middot;{' '}
                          {r.Capacities} kg &middot; {r.MaxOrderCount} pax
                          &middot; {r.MaxTotalTime} min
                        </span>
                        <span className={SolvePanel_module_css_1.default.vehicleMeta}>
                          {r.StartDepotName} &rarr; {r.EndDepotName}
                        </span>
                      </div>
                      <div className={SolvePanel_module_css_1.default.rowActions}>
                        <button className={SolvePanel_module_css_1.default.editBtn} onClick={() => {
                        setEditingVehicle({ idx, form: routeToForm(r) });
                        setAddingVehicle(false);
                    }}>
                          Edit
                        </button>
                        <button className={SolvePanel_module_css_1.default.removeBtn} onClick={() => removeVehicle(idx)}>
                          x
                        </button>
                      </div>
                    </>)}
                </div>))}
            </div>)}
        </div>

        
        <div className={SolvePanel_module_css_1.default.section}>
          <div className={SolvePanel_module_css_1.default.sectionHeader}>
            <h2 className={SolvePanel_module_css_1.default.sectionTitle}>
              Passengers ({passengers.length})
            </h2>
            <div className={SolvePanel_module_css_1.default.headerBtns}>
              <button className={SolvePanel_module_css_1.default.addToggle} onClick={() => {
            setShowAddForm((v) => !v);
            setEditingPassenger(null);
        }}>
                {showAddForm ? 'Cancel' : '+ Add'}
              </button>
              <button className={SolvePanel_module_css_1.default.collapseBtn} onClick={() => setShowPassengers((v) => !v)}>
                {showPassengers ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>
          {showAddForm && (<AddressForm_1.default token={token} onAdd={handleAddPassenger}/>)}

          {editingPassenger && (<div className={SolvePanel_module_css_1.default.vehicleForm}>
              <h3 className={SolvePanel_module_css_1.default.editFormTitle}>Edit Passenger</h3>
              <div className={SolvePanel_module_css_1.default.formRow2}>
                <div className={SolvePanel_module_css_1.default.formHalf}>
                  <label>Name</label>
                  <input className={SolvePanel_module_css_1.default.formInput} value={editingPassenger.Name} onChange={(e) => setEditingPassenger((p) => p && { ...p, Name: e.target.value })}/>
                </div>
                <div className={SolvePanel_module_css_1.default.formHalf}>
                  <label>Boarding Time (local)</label>
                  <input className={SolvePanel_module_css_1.default.formInput} type="datetime-local" value={editingPassenger.boardingTime} onChange={(e) => setEditingPassenger((p) => p && { ...p, boardingTime: e.target.value })}/>
                </div>
              </div>
              <div className={SolvePanel_module_css_1.default.formRow}>
                <label>Street / Block / Flat</label>
                <input className={SolvePanel_module_css_1.default.formInput} value={editingPassenger.address} placeholder="e.g. A-12, Sector 18" onChange={(e) => setEditingPassenger((p) => p && { ...p, address: e.target.value })}/>
              </div>
              <div className={SolvePanel_module_css_1.default.formRow2}>
                <div className={SolvePanel_module_css_1.default.formHalf}>
                  <label>District</label>
                  <input className={SolvePanel_module_css_1.default.formInput} value={editingPassenger.district} placeholder="e.g. Gautam Buddha Nagar" onChange={(e) => setEditingPassenger((p) => p && { ...p, district: e.target.value })}/>
                </div>
                <div className={SolvePanel_module_css_1.default.formHalf}>
                  <label>City</label>
                  <input className={SolvePanel_module_css_1.default.formInput} value={editingPassenger.city} placeholder="e.g. Noida" onChange={(e) => setEditingPassenger((p) => p && { ...p, city: e.target.value })}/>
                </div>
              </div>
              <div className={SolvePanel_module_css_1.default.formRow2}>
                <div className={SolvePanel_module_css_1.default.formHalf}>
                  <label>State</label>
                  <input className={SolvePanel_module_css_1.default.formInput} value={editingPassenger.state} placeholder="e.g. Uttar Pradesh" onChange={(e) => setEditingPassenger((p) => p && { ...p, state: e.target.value })}/>
                </div>
                <div className={SolvePanel_module_css_1.default.formHalf}>
                  <label>Pin Code</label>
                  <input className={SolvePanel_module_css_1.default.formInput} value={editingPassenger.pinCode} placeholder="e.g. 201301" onChange={(e) => setEditingPassenger((p) => p && { ...p, pinCode: e.target.value })}/>
                </div>
              </div>
              {geocodeError && <p className={SolvePanel_module_css_1.default.error}>{geocodeError}</p>}
              {editingPassenger.geocodedAddress && (<div className={SolvePanel_module_css_1.default.geocodedBanner}>
                  <div>
                    <p className={SolvePanel_module_css_1.default.geocodedAddr}>
                      {editingPassenger.geocodedAddress}
                    </p>
                    <p className={SolvePanel_module_css_1.default.geocodedCoords}>
                      {editingPassenger.latitude.toFixed(5)}N,{' '}
                      {editingPassenger.longitude.toFixed(5)}E
                    </p>
                  </div>
                </div>)}
              <div className={SolvePanel_module_css_1.default.formActions}>
                <button className={SolvePanel_module_css_1.default.geocodeEditBtn} onClick={geocodePassengerEdit} disabled={geocodeLoading}>
                  {geocodeLoading ? 'Locating...' : 'Geocode'}
                </button>
                <button className={SolvePanel_module_css_1.default.saveBtn} onClick={saveEditPassenger}>
                  Save
                </button>
                <button className={SolvePanel_module_css_1.default.cancelBtn} onClick={() => setEditingPassenger(null)}>
                  Cancel
                </button>
              </div>
            </div>)}

          {showPassengers && (<div className={SolvePanel_module_css_1.default.passengerList}>
              {passengers.map((p, idx) => (<div key={p.id} className={SolvePanel_module_css_1.default.passengerRow}>
                  <span className={SolvePanel_module_css_1.default.passengerIdx}>{idx + 1}</span>
                  <div className={SolvePanel_module_css_1.default.passengerInfo}>
                    <span className={SolvePanel_module_css_1.default.passengerName}>{p.Name}</span>
                    <span className={SolvePanel_module_css_1.default.passengerAddr}>{p.address}</span>
                    <span className={SolvePanel_module_css_1.default.passengerTime}>
                      {formatIST(p.boardingTime)} IST
                    </span>
                  </div>
                  <div className={SolvePanel_module_css_1.default.rowActions}>
                    <button className={SolvePanel_module_css_1.default.editBtn} onClick={() => startEditPassenger(p)}>
                      Edit
                    </button>
                    <button className={SolvePanel_module_css_1.default.removeBtn} onClick={() => handleRemovePassenger(p.id)}>
                      x
                    </button>
                  </div>
                </div>))}
              {passengers.length === 0 && (<p className={SolvePanel_module_css_1.default.emptyMsg}>No passengers added yet.</p>)}
            </div>)}
        </div>

        
        <div className={SolvePanel_module_css_1.default.section}>
          {error && <p className={SolvePanel_module_css_1.default.error}>{error}</p>}
          <button className={SolvePanel_module_css_1.default.solveBtn} onClick={handleSolve} disabled={loading}>
            {loading ? (<>
                <span className={SolvePanel_module_css_1.default.spinner}/> Solving...
              </>) : ('Solve Route')}
          </button>
        </div>

        {result && lastInput && (<div className={SolvePanel_module_css_1.default.section}>
            <h2 className={SolvePanel_module_css_1.default.sectionTitle}>Results</h2>
            <RouteResults_1.default result={result}/>
          </div>)}
      </div>
    </aside>);
}
//# sourceMappingURL=SolvePanel.js.map