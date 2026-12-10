import { describe, expect, it } from "vitest";
import { parseRoomTable } from "./booking-parse";

const md = `| Tipul camerei | Preţ | Mese | Alegeți |
| --- | --- | --- | --- |
| [Cameră Deluxe dublă sau twin](https://x#RD1)<br>Au mai rămas 2<br>18 m²<br>Capacitate pentru:<br>2 de adulți<br>- 1 pat dublu<br>Izolare fonică<br>WiFi gratuit | € 120<br>Include taxe | Flexibil<br>### Mese<br>Fără mese.<br>### Anulare<br>**Anulare gratuită** înainte de 11 decembrie<br>### Plată în avans<br>**Plătiți online** | 0<br>1 |`;

describe("parseRoomTable", () => {
  it("reads rooms left, size, beds and facilities without prices", () => {
    const [r] = parseRoomTable(md);
    expect(r).toMatchObject({ name: "Cameră Deluxe dublă sau twin", roomsLeft: 2, sizeM2: 18, maxAdults: 2, beds: "1 pat dublu", facilities: ["Izolare fonică", "WiFi gratuit"] });
    expect(r!.options[0]).toMatchObject({ policy: "Flexibil", payment: "Plătiți online" });
    expect(JSON.stringify(r)).not.toContain("€");
  });
});
