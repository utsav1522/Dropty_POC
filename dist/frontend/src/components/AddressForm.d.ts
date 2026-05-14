export interface PassengerOrder {
    id: string;
    Name: string;
    address: string;
    longitude: number;
    latitude: number;
    boardingTime: string;
    ServiceTime: number;
    MaxViolationTime1: number;
    DeliveryQuantities: string;
}
interface Props {
    token: string;
    onAdd: (order: PassengerOrder) => void;
}
export default function AddressForm({ token, onAdd }: Props): import("react").JSX.Element;
export {};
