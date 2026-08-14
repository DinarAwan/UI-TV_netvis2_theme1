// app/app/[devicePath]/hotel-info/page.tsx

// "use client";

// import { useDevice } from "@/providers/DeviceProvider";

// export default function HotelInfoPage() {
//   const device = useDevice();

//   return (
//     <div>
//       <h1>Hotel Info</h1>

//       <p>
//         Hotel:
//         {device?.property?.name}
//       </p>

//       <p>
//         Room:
//         {device?.room?.name}
//       </p>
//     </div>
//   );
// }

import HotelInfoComponent from "@/features/hotel-info/HotelInfo";

export default function Page() {
  return <HotelInfoComponent />;
}