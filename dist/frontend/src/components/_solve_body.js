"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = SolvePanel;
const DEPOTS = [
    { Name: 'Dropty_Warehouse', longitude: 77.3744, latitude: 28.6275, TimeWindowStart1: '2026-05-15T23:30:00Z', TimeWindowEnd1: '2026-05-16T12:00:00Z' },
    { Name: 'IGI_Airport_T3', longitude: 77.1025, latitude: 28.5562, TimeWindowStart1: '2026-05-15T23:30:00Z', TimeWindowEnd1: '2026-05-16T12:00:00Z' },
];
const DEFAULT_ROUTES = [
    { Name: 'Van_01', StartDepotName: 'Dropty_Warehouse', EndDepotName: 'IGI_Airport_T3', EarliestStartTime: '2026-05-15T23:30:00Z', LatestStartTime: '2026-05-16T00:30:00Z', Capacities: '150', MaxOrderCount: 4, MaxTotalTime: 300, MaxTotalDistance: 200, StartDepotServiceTime: 10, EndDepotServiceTime: 15 },
    { Name: 'Van_02', StartDepotName: 'Dropty_Warehouse', EndDepotName: 'IGI_Airport_T3', EarliestStartTime: '2026-05-16T00:00:00Z', LatestStartTime: '2026-05-16T01:00:00Z', Capacities: '150', MaxOrderCount: 4, MaxTotalTime: 300, MaxTotalDistance: 200, StartDepotServiceTime: 10, EndDepotServiceTime: 15 },
    { Name: 'Van_03', StartDepotName: 'Dropty_Warehouse', EndDepotName: 'IGI_Airport_T3', EarliestStartTime: '2026-05-16T00:30:00Z', LatestStartTime: '2026-05-16T01:30:00Z', Capacities: '150', MaxOrderCount: 4, MaxTotalTime: 300, MaxTotalDistance: 200, StartDepotServiceTime: 10, EndDepotServiceTime: 15 },
];
const DEFAULT_PASSENGERS = [
    { id: '1', Name: 'Cust_001', address: 'Connaught Place, New Delhi, Delhi', longitude: 77.2167, latitude: 28.6328, boardingTime: '2026-05-16T06:00:00Z', ServiceTime: 5, MaxViolationTime1: 30, DeliveryQuantities: '1' },
    { id: '2', Name: 'Cust_002', address: 'Dwarka Sector 12, New Delhi, Delhi', longitude: 77.0955, latitude: 28.6304, boardingTime: '2026-05-16T06:10:00Z', ServiceTime: 5, MaxViolationTime1: 30, DeliveryQuantities: '1' },
    { id: '3', Name: 'Cust_003', address: 'Sector 18, Noida, Uttar Pradesh', longitude: 77.3553, latitude: 28.5833, boardingTime: '2026-05-16T06:20:00Z', ServiceTime: 5, MaxViolationTime1: 30, DeliveryQuantities: '1' },
    { id: '4', Name: 'Cust_004', address: 'Sector 29, Gurugram, Haryana', longitude: 77.1855, latitude: 28.5008, boardingTime: '2026-05-16T06:30:00Z', ServiceTime: 5, MaxViolationTime1: 30, DeliveryQuantities: '1' },
    { id: '5', Name: 'Cust_005', address: 'Sector 15, Faridabad, Haryana', longitude: 77.3101, latitude: 28.4728, boardingTime: '2026-05-16T06:40:00Z', ServiceTime: 5, MaxViolationTime1: 30, DeliveryQuantities: '1' },
    { id: '6', Name: 'Cust_006', address: 'Palam, South West Delhi, Delhi', longitude: 77.0669, latitude: 28.4817, boardingTime: '2026-05-16T06:50:00Z', ServiceTime: 5, MaxViolationTime1: 30, DeliveryQuantities: '1' },
    { id: '7', Name: 'Cust_007', address: 'Sector 62, Noida, Uttar Pradesh', longitude: 77.4126, latitude: 28.6304, boardingTime: '2026-05-16T07:00:00Z', ServiceTime: 5, MaxViolationTime1: 30, DeliveryQuantities: '1' },
    { id: '8', Name: 'Cust_008', address: 'Loni, Ghaziabad, Uttar Pradesh', longitude: 77.2847, latitude: 28.7041, boardingTime: '2026-05-16T07:10:00Z', ServiceTime: 5, MaxViolationTime1: 30, DeliveryQuantities: '1' },
    { id: '9', Name: 'Cust_009', address: 'Rohini Sector 3, North West Delhi, Delhi', longitude: 77.1518, latitude: 28.7106, boardingTime: '2026-05-16T07:20:00Z', ServiceTime: 5, MaxViolationTime1: 30, DeliveryQuantities: '1' },
    { id: '10', Name: 'Cust_010', address: 'Uttam Nagar, West Delhi, Delhi', longitude: 77.0299, latitude: 28.6539, boardingTime: '2026-05-16T07:30:00Z', ServiceTime: 5, MaxViolationTime1: 30, DeliveryQuantities: '1' },
];
function toLocalDatetime(utcIso) {
    const d = new Date(utcIso);
    const p = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}
function toUtcIso(local) { return new Date(local).toISOString(); }
function formatIST(utcIso) {
    return new Date(utcIso).toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' });
}
const BLANK_VEHICLE = {
    Name: '', StartDepotName: 'Dropty_Warehouse', EndDepotName: 'IGI_Airport_T3',
    EarliestStartTime: '2026-05-15T23:30', LatestStartTime: '2026-05-16T00:30',
    Capacities: '150', MaxOrderCount: 4, MaxTotalTime: 300, MaxTotalDistance: 200,
    StartDepotServiceTime: 10, EndDepotServiceTime: 15,
};
function routeToForm(r) {
    return {
        Name: r.Name,
        StartDepotName: r.StartDepotName,
        EndDepotName: r.EndDepotName,
        EarliestStartTime: toLocalDatetime(r.EarliestStartTime ?? '2026-05-15T23:30:00Z'),
        LatestStartTime: r.LatestStartTime ? toLocalDatetime(r.LatestStartTime) : '',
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
        Name: f.Name, StartDepotName: f.StartDepotName, EndDepotName: f.EndDepotName,
        EarliestStartTime: toUtcIso(f.EarliestStartTime),
        Capacities: f.Capacities, MaxOrderCount: f.MaxOrderCount,
        MaxTotalTime: f.MaxTotalTime, MaxTotalDistance: f.MaxTotalDistance,
        StartDepotServiceTime: f.StartDepotServiceTime, EndDepotServiceTime: f.EndDepotServiceTime,
    };
    if (f.LatestStartTime)
        r.LatestStartTime = toUtcIso(f.LatestStartTime);
    return r;
}
function passengerToEditForm(p) {
    return {
        id: p.id, Name: p.Name, boardingTime: toLocalDatetime(p.boardingTime),
        address: '', district: '', city: '', state: '', country: 'India', pinCode: '',
        longitude: p.longitude, latitude: p.latitude,
        ServiceTime: p.ServiceTime, MaxViolationTime1: p.MaxViolationTime1,
        DeliveryQuantities: p.DeliveryQuantities, geocodedAddress: p.address,
    };
}
function VehicleFormUI({ form, onChange, onSave, onCancel, saveLabel }) {
    const set = (key, val) => onChange({ ...form, [key]: val });
    return className = { styles, : .vehicleForm } >
        className;
    {
        styles.formRow;
    }
     >
        Vehicle;
    Name < /label>
        < input;
    className = { styles, : .formInput };
    value = { form, : .Name };
    placeholder = "Van_04";
    onChange = {}(e);
    set('Name', e.target.value);
}
/>
    < /div>
    < div;
className = { styles, : .formRow2 } >
    className;
{
    styles.formHalf;
}
 > Start;
Depot < /label><input className={styles.formInput} value={form.StartDepotName} onChange={(e) => set('StartDepotName', e.target.value)} / > /div>
    < div;
className = { styles, : .formHalf } > End;
Depot < /label><input className={styles.formInput} value={form.EndDepotName} onChange={(e) => set('EndDepotName', e.target.value)} / > /div>
    < /div>
    < div;
className = { styles, : .formRow2 } >
    className;
{
    styles.formHalf;
}
 > Earliest;
Depart(local) < /label><input className={styles.formInput} type="datetime-local" value={form.EarliestStartTime} onChange={(e) => set('EarliestStartTime', e.target.value)} / > /div>
    < div;
className = { styles, : .formHalf } > Latest;
Depart(local) < /label><input className={styles.formInput} type="datetime-local" value={form.LatestStartTime} onChange={(e) => set('LatestStartTime', e.target.value)} / > /div>
    < /div>
    < div;
className = { styles, : .formRow2 } >
    className;
{
    styles.formHalf;
}
 > Capacity(kg) < /label><input className={styles.formInput} value={form.Capacities} onChange={(e) => set('Capacities', e.target.value)} / > /div>
    < div;
className = { styles, : .formHalf } > Max;
Passengers < /label><input className={styles.formInput} type="number" min={1} value={form.MaxOrderCount} onChange={(e) => set('MaxOrderCount', Number(e.target.value))} / > /div>
    < /div>
    < div;
className = { styles, : .formRow2 } >
    className;
{
    styles.formHalf;
}
 > Max;
Time(min) < /label><input className={styles.formInput} type="number" min={1} value={form.MaxTotalTime} onChange={(e) => set('MaxTotalTime', Number(e.target.value))} / > /div>
    < div;
className = { styles, : .formHalf } > Max;
Distance(km) < /label><input className={styles.formInput} type="number" min={1} value={form.MaxTotalDistance} onChange={(e) => set('MaxTotalDistance', Number(e.target.value))} / > /div>
    < /div>
    < div;
className = { styles, : .formRow2 } >
    className;
{
    styles.formHalf;
}
 > Start;
Svc;
Time(min) < /label><input className={styles.formInput} type="number" min={0} value={form.StartDepotServiceTime} onChange={(e) => set('StartDepotServiceTime', Number(e.target.value))} / > /div>
    < div;
className = { styles, : .formHalf } > End;
Svc;
Time(min) < /label><input className={styles.formInput} type="number" min={0} value={form.EndDepotServiceTime} onChange={(e) => set('EndDepotServiceTime', Number(e.target.value))} / > /div>
    < /div>
    < div;
className = { styles, : .formActions } >
    className;
{
    styles.saveBtn;
}
onClick = { onSave } > { saveLabel } < /button>
    < button;
className = { styles, : .cancelBtn };
onClick = { onCancel } > Cancel < /button>
    < /div>
    < /div>;
;
function SolvePanel({ token, onResult, onLogout }) {
    const [routes, setRoutes] = useState(DEFAULT_ROUTES);
    const [showVehicles, setShowVehicles] = useState(false);
    const [addingVehicle, setAddingVehicle] = useState(false);
    const [newVehicleForm, setNewVehicleForm] = useState({ ...BLANK_VEHICLE });
    const [editingVehicle, setEditingVehicle] = useState(null);
    const [passengers, setPassengers] = useState(DEFAULT_PASSENGERS);
    const [showAddForm, setShowAddForm] = useState(false);
    const [editingPassenger, setEditingPassenger] = useState(null);
    const [geocodeLoading, setGeocodeLoading] = useState(false);
    const [geocodeError, setGeocodeError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [result, setResult] = useState(null);
    const [lastInput, setLastInput] = useState(null);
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
        setRoutes((prev) => prev.map((r, i) => (i === editingVehicle.idx ? formToRoute(editingVehicle.form) : r)));
        setEditingVehicle(null);
    }
    function removeVehicle(idx) { setRoutes((prev) => prev.filter((_, i) => i !== idx)); }
    function handleAddPassenger(order) { setPassengers((prev) => [...prev, order]); setShowAddForm(false); }
    function handleRemovePassenger(id) { setPassengers((prev) => prev.filter((p) => p.id !== id)); }
    function startEditPassenger(p) { setEditingPassenger(passengerToEditForm(p)); setShowAddForm(false); setGeocodeError(null); }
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
            const res = await geocodeAddress(token, { address, district, city, state, country, pinCode });
            setEditingPassenger((p) => p && { ...p, longitude: res.longitude, latitude: res.latitude, geocodedAddress: res.address });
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
            id: editingPassenger.id, Name: editingPassenger.Name,
            address: editingPassenger.geocodedAddress, longitude: editingPassenger.longitude, latitude: editingPassenger.latitude,
            boardingTime: toUtcIso(editingPassenger.boardingTime),
            ServiceTime: editingPassenger.ServiceTime, MaxViolationTime1: editingPassenger.MaxViolationTime1,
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
            orders: passengers.map((p) => ({ Name: p.Name, longitude: p.longitude, latitude: p.latitude, ServiceTime: p.ServiceTime, boardingTime: p.boardingTime, MaxViolationTime1: p.MaxViolationTime1, DeliveryQuantities: p.DeliveryQuantities })),
            depots: DEPOTS, routes, async: false,
        };
        try {
            const res = await solveVrp(token, payload);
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
    return className = { styles, : .panel } >
        className;
    {
        styles.header;
    }
     >
        className;
    {
        styles.brand;
    }
     >
        width;
    "24";
    height = "24";
    viewBox = "0 0 40 40";
    fill = "none" >
        width;
    "40";
    height = "40";
    rx = "10";
    fill = "#4A90D9" /  >
        d;
    "M12 28L20 12L28 28";
    stroke = "white";
    strokeWidth = "3";
    strokeLinecap = "round";
    strokeLinejoin = "round" /  >
        d;
    "M15 23H25";
    stroke = "white";
    strokeWidth = "3";
    strokeLinecap = "round" /  >
        /svg>
        < span;
    className = { styles, : .brandName } > Dropty < /span>
        < /div>
        < button;
    className = { styles, : .logoutBtn };
    onClick = { onLogout } > Sign;
    out < /button>
        < /div>
        < div;
    className = { styles, : .body } >
        {}
        < div;
    className = { styles, : .section } >
        className;
    {
        styles.sectionHeader;
    }
     >
        className;
    {
        styles.sectionTitle;
    }
     > Vehicles({ routes, : .length }) < /h2>
        < div;
    className = { styles, : .headerBtns } >
        className;
    {
        styles.addToggle;
    }
    onClick = {}();
    {
        setAddingVehicle((v) => !v);
        setEditingVehicle(null);
    }
}
 > { addingVehicle, 'Cancel': '+ Add' } < /button>
    < button;
className = { styles, : .collapseBtn };
onClick = {}();
setShowVehicles((v) => !v);
 > { showVehicles, 'Hide': 'Show' } < /button>
    < /div>
    < /div>;
{
    addingVehicle && form;
    {
        newVehicleForm;
    }
    onChange = { setNewVehicleForm };
    onSave = { addVehicle };
    onCancel = {}();
    setAddingVehicle(false);
}
saveLabel = "Add Vehicle" /  > ;
{
    showVehicles && className;
    {
        styles.vehicleList;
    }
     >
        { routes, : .map((r, idx) => key = { r, : .Name + idx }, className = { styles, : .vehicleRow } >
                { editingVehicle, idx } === idx ? form = { editingVehicle, : .form } : , onChange = {}(f), setEditingVehicle({ idx, form: f })) };
    onSave = { saveEditVehicle };
    onCancel = {}();
    setEditingVehicle(null);
}
saveLabel = "Save" /  >
;
className = { styles, : .vehicleInfo } >
    className;
{
    styles.vehicleName;
}
 > { r, : .Name } < /span>
    < span;
className = { styles, : .vehicleMeta } > { formatIST(r) { }, : .EarliestStartTime ?? '' };
IST & middot;
{
    r.Capacities;
}
kg & middot;
{
    r.MaxOrderCount;
}
pax & middot;
{
    r.MaxTotalTime;
}
min < /span>
    < span;
className = { styles, : .vehicleMeta } > { r, : .StartDepotName } & rarr;
{
    r.EndDepotName;
}
/span>
    < /div>
    < div;
className = { styles, : .rowActions } >
    className;
{
    styles.editBtn;
}
onClick = {}();
{
    setEditingVehicle({ idx, form: routeToForm(r) });
    setAddingVehicle(false);
}
 > Edit < /button>
    < button;
className = { styles, : .removeBtn };
onClick = {}();
removeVehicle(idx);
 > x < /button>
    < /div>
    < />;
/div>;
/div>;
/div>;
{ }
className;
{
    styles.section;
}
 >
    className;
{
    styles.sectionHeader;
}
 >
    className;
{
    styles.sectionTitle;
}
 > Passengers({ passengers, : .length }) < /h2>
    < button;
className = { styles, : .addToggle };
onClick = {}();
{
    setShowAddForm((v) => !v);
    setEditingPassenger(null);
}
 > { showAddForm, 'Cancel': '+ Add' } < /button>
    < /div>;
{
    showAddForm && token;
    {
        token;
    }
    onAdd = { handleAddPassenger } /  > ;
}
{
    editingPassenger && className;
    {
        styles.vehicleForm;
    }
     >
        className;
    {
        styles.editFormTitle;
    }
     > Edit;
    Passenger < /h3>
        < div;
    className = { styles, : .formRow2 } >
        className;
    {
        styles.formHalf;
    }
     > Name < /label><input className={styles.formInput} value={editingPassenger.Name} onChange={(e) => setEditingPassenger((p) => p && { ...p, Name: e.target.value })} / > /div>
        < div;
    className = { styles, : .formHalf } > Boarding;
    Time(local) < /label><input className={styles.formInput} type="datetime-local" value={editingPassenger.boardingTime} onChange={(e) => setEditingPassenger((p) => p && { ...p, boardingTime: e.target.value })} / > /div>
        < /div>
        < div;
    className = { styles, : .formRow } > Street / Block / Flat < /label><input className={styles.formInput} value={editingPassenger.address} placeholder="e.g. A-12, Sector 18" onChange={(e) => setEditingPassenger((p) => p && { ...p, address: e.target.value })} / > /div>
        < div;
    className = { styles, : .formRow2 } >
        className;
    {
        styles.formHalf;
    }
     > District < /label><input className={styles.formInput} value={editingPassenger.district} placeholder="e.g. Gautam Buddha Nagar" onChange={(e) => setEditingPassenger((p) => p && { ...p, district: e.target.value })} / > /div>
        < div;
    className = { styles, : .formHalf } > City < /label><input className={styles.formInput} value={editingPassenger.city} placeholder="e.g. Noida" onChange={(e) => setEditingPassenger((p) => p && { ...p, city: e.target.value })} / > /div>
        < /div>
        < div;
    className = { styles, : .formRow2 } >
        className;
    {
        styles.formHalf;
    }
     > State < /label><input className={styles.formInput} value={editingPassenger.state} placeholder="e.g. Uttar Pradesh" onChange={(e) => setEditingPassenger((p) => p && { ...p, state: e.target.value })} / > /div>
        < div;
    className = { styles, : .formHalf } > Pin;
    Code < /label><input className={styles.formInput} value={editingPassenger.pinCode} placeholder="e.g. 201301" onChange={(e) => setEditingPassenger((p) => p && { ...p, pinCode: e.target.value })} / > /div>
        < /div>;
    {
        geocodeError && className;
        {
            styles.error;
        }
         > { geocodeError } < /p>;
    }
    {
        editingPassenger.geocodedAddress && className;
        {
            styles.geocodedBanner;
        }
         >
            className;
        {
            styles.geocodedAddr;
        }
         > { editingPassenger, : .geocodedAddress } < /p>
            < p;
        className = { styles, : .geocodedCoords } > { editingPassenger, : .latitude.toFixed(5) };
        N, { editingPassenger, : .longitude.toFixed(5) };
        E < /p>
            < /div>
            < /div>;
    }
    className;
    {
        styles.formActions;
    }
     >
        className;
    {
        styles.geocodeEditBtn;
    }
    onClick = { geocodePassengerEdit };
    disabled = { geocodeLoading } > { geocodeLoading, 'Locating...': 'Geocode' } < /button>
        < button;
    className = { styles, : .saveBtn };
    onClick = { saveEditPassenger } > Save < /button>
        < button;
    className = { styles, : .cancelBtn };
    onClick = {}();
    setEditingPassenger(null);
}
 > Cancel < /button>
    < /div>
    < /div>;
className;
{
    styles.passengerList;
}
 >
    { passengers, : .map((p, idx) => key = { p, : .id }, className = { styles, : .passengerRow } >
            className, { styles, : .passengerIdx } > { idx } + 1) } < /span>
    < div;
className = { styles, : .passengerInfo } >
    className;
{
    styles.passengerName;
}
 > { p, : .Name } < /span>
    < span;
className = { styles, : .passengerAddr } > { p, : .address } < /span>
    < span;
className = { styles, : .passengerTime } > { formatIST(p) { }, : .boardingTime };
IST < /span>
    < /div>
    < div;
className = { styles, : .rowActions } >
    className;
{
    styles.editBtn;
}
onClick = {}();
startEditPassenger(p);
 > Edit < /button>
    < button;
className = { styles, : .removeBtn };
onClick = {}();
handleRemovePassenger(p.id);
 > x < /button>
    < /div>
    < /div>;
{
    passengers.length === 0 && className;
    {
        styles.emptyMsg;
    }
     > No;
    passengers;
    added;
    yet. < /p>;
}
/div>
    < /div>;
{ }
className;
{
    styles.section;
}
 >
    { error } && className;
{
    styles.error;
}
 > { error } < /p>;
className;
{
    styles.solveBtn;
}
onClick = { handleSolve };
disabled = { loading } >
    {} < span;
className = { styles, : .spinner } /  > Solving;
/> : 'Solve Route';
/button>
    < /div>;
{
    result && lastInput && className;
    {
        styles.section;
    }
     >
        className;
    {
        styles.sectionTitle;
    }
     > Results < /h2>
        < RouteResults;
    result = { result } /  >
        /div>;
}
/div>
    < /aside>;
;
//# sourceMappingURL=_solve_body.js.map