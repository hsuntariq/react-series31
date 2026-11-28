import { FaStore } from "react-icons/fa";
import { IoLocationSharp } from "react-icons/io5";
import { FaClock } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";

export const storeData = [
  {
    id: 1,
    name: "E-7 New Islamabad",
    address: "13-K Bhittai Road",
    timing: "02:00 PM – 03:00 AM",
    status: "Open Now",
    distance: "0.1 KM away from you",
    icon: <FaStore />,
    locationIcon: <IoLocationSharp />,
    clockIcon: <FaClock />,
    arrowIcon: <IoIosArrowForward />,
  },
  {
    id: 2,
    name: "F-10 Markaz Islamabad",
    address: "Main F-10 Markaz",
    timing: "01:00 PM – 02:00 AM",
    status: "Open Now",
    distance: "2.5 KM away from you",
    icon: <FaStore />,
    locationIcon: <IoLocationSharp />,
    clockIcon: <FaClock />,
    arrowIcon: <IoIosArrowForward />,
  },
  {
    id: 3,
    name: "Blue Area Islamabad",
    address: "Jinnah Avenue, Blue Area",
    timing: "03:00 PM – 01:00 AM",
    status: "Closed",
    distance: "4.2 KM away from you",
    icon: <FaStore />,
    locationIcon: <IoLocationSharp />,
    clockIcon: <FaClock />,
    arrowIcon: <IoIosArrowForward />,
  },
];
