"use client";

import Image from "next/image";
import Link from "next/link";

export default function CheckoutPage() {
  return (
    <div className="w-[1440px] h-[2624px] relative bg-white overflow-hidden">
      {/* Navbar */}
      <Link href="/"><div className="left-[512px] top-[58px] absolute justify-start text-red-950 text-2xl font-normal font-['Inter']">Home</div></Link>
      <Link href="/new-arrivals"><div className="left-[627px] top-[58px] absolute justify-start text-red-950 text-2xl font-normal font-['Inter']">New Arrivals</div></Link>
      <Link href="/gallery"><div className="left-[796px] top-[58px] absolute justify-start text-red-950 text-2xl font-normal font-['Inter']">Gallery</div></Link>
      <Link href="/about"><div className="left-[905px] top-[58px] absolute justify-start text-red-950 text-2xl font-normal font-['Inter']">About</div></Link>
      <Link href="/contact"><div className="left-[999px] top-[58px] absolute justify-start text-red-950 text-2xl font-normal font-['Inter']">Contact</div></Link>
      <div className="w-72 h-20 left-[1140px] top-[17px] absolute bg-red-950 rounded-[40px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <Link href="/booking"><div className="left-[1175px] top-[35px] absolute justify-start text-rose-50 text-4xl font-bold font-['Inter']">Book Fitting</div></Link>

      {/* Hero Banner */}
      <Image
        className="w-[1566px] h-96 left-[-53px] top-[100px] absolute shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] object-cover"
        src="/images/Rectangle 2 (2).png"
        alt="Hero banner"
        width={1566}
        height={390}
      />

      {/* Progress Steps */}
      <div className="left-[168px] top-[490px] absolute justify-start text-black text-2xl font-bold font-['Inter'] leading-[120px]">Order</div>
      <div className="left-[477px] top-[499px] absolute justify-start text-black text-2xl font-bold font-['Inter'] leading-[120px]">Shipping</div>
      <div className="left-[781px] top-[499px] absolute justify-start text-black text-2xl font-bold font-['Inter'] leading-[120px]">Payment</div>
      <div className="left-[1077px] top-[499px] absolute justify-start text-black text-2xl font-bold font-['Inter'] leading-[120px]">Review</div>
      <div className="w-[906px] h-40 left-[351px] top-[252px] absolute justify-start text-white text-9xl font-bold font-['Inter'] leading-[120px]">CHECK OUT</div>

      {/* Footer background */}
      <div className="w-[1505px] h-96 left-[-33px] top-[2183px] absolute bg-red-950 shadow-[0px_6px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="w-[1306.50px] h-0 left-[57px] top-[2600px] absolute outline outline-1 outline-offset-[-0.50px] outline-rose-50" />

      {/* Newsletter */}
      <div className="left-[24px] top-[2468px] absolute justify-start text-white text-2xl font-medium font-['Inter']">Subscribe to our newsletter</div>
      <div className="w-80 left-[24px] top-[2497px] absolute justify-start text-white text-xs font-medium font-['Inter']">join our email newsletter to receive the latest product updates and receive 10% off your first order</div>
      <div className="w-80 h-8 left-[23px] top-[2546px] absolute opacity-95 bg-red-50 rounded-xl overflow-hidden">
        <input
          type="email"
          placeholder="Email address"
          className="w-[180px] h-full px-3 bg-transparent text-black/60 text-xs font-medium font-['Inter'] outline-none"
        />
        <button className="absolute right-0 top-0 w-20 h-6 mt-1 mr-1 bg-red-950 rounded-xl text-white text-xs font-medium font-['Inter'] cursor-pointer">
          Submit
        </button>
      </div>

      {/* Footer Links */}
      <Link href="/contact"><div className="left-[513px] top-[2230px] absolute justify-start text-white text-2xl font-semibold font-['Inter']">CONTACT </div></Link>
      <div className="left-[774px] top-[2228px] absolute justify-start text-white text-2xl font-semibold font-['Inter']">PAGES</div>
      <div className="left-[977px] top-[2230px] absolute justify-start text-white text-2xl font-semibold font-['Inter']">HELP &amp; SUPPORT</div>
      <div className="left-[1247px] top-[2230px] absolute justify-start text-white text-2xl font-semibold font-['Inter']">FOLLOW US</div>
      <div className="left-[775px] top-[2254px] absolute justify-start text-white text-base font-semibold font-['Inter'] leading-9">
        <Link href="/gallery">Search</Link><br/>
        <Link href="/about">About Us</Link><br/>
        <Link href="/contact">Contact Us</Link><br/>
        <Link href="/blog">Blog</Link><br/>
        <Link href="/gallery">All Collection</Link>
      </div>
      <div className="left-[977px] top-[2261px] absolute justify-start text-white text-base font-semibold font-['Inter'] leading-8">
        <Link href="/contact">Contact Us</Link><br/>
        <Link href="/cart">cart products</Link><br/>
        <Link href="/faq">FAQ&apos;S</Link><br/>
        <Link href="/gallery">All Collection</Link>
      </div>
      <div className="left-[1247px] top-[2261px] absolute justify-start text-white text-base font-semibold font-['Inter'] leading-8">Instagram<br/>Behance<br/>Pinterest<br/>Tiktok</div>
      <div className="left-[513px] top-[2272px] absolute justify-start text-white text-base font-semibold font-['Inter'] leading-8">+234 123456789<br/>example@gmail.com</div>
      <div className="left-[16px] top-[2256px] absolute opacity-40 justify-start text-white text-6xl font-semibold font-['Inter'] leading-8">G-STITCHES</div>
      <div className="left-[905px] top-[2494px] absolute opacity-40 justify-start text-white text-6xl font-semibold font-['Inter'] leading-8">G-STITCHES</div>
      <div className="left-[16px] top-[2302px] absolute opacity-70 justify-start text-white text-2xl font-semibold font-['Inter'] leading-8">2025 G-STITCHES all right reserved</div>

      {/* Main card background */}
      <div className="w-[1283px] h-[1470px] left-[72px] top-[599px] absolute bg-red-50 rounded-[46px] shadow-[8px_8px_4px_0px_rgba(0,0,0,0.25)]" />

      {/* Price badges */}
      <div className="w-24 h-7 left-[1254px] top-[725px] absolute bg-red-950 rounded-lg" />
      <div className="w-24 h-7 left-[1254px] top-[1005px] absolute bg-red-950 rounded-lg" />
      <div className="w-24 h-7 left-[1254px] top-[1285px] absolute bg-red-950 rounded-lg" />
      <div className="w-24 h-7 left-[1254px] top-[1565px] absolute bg-red-950 rounded-lg" />

      {/* Delete badges */}
      <button className="w-24 h-7 left-[1254px] top-[893px] absolute bg-red-950 rounded-lg cursor-pointer hover:bg-red-800 transition-colors">
        <span className="text-white text-base font-bold font-['Inter']">Delete</span>
      </button>
      <button className="w-24 h-7 left-[1254px] top-[1173px] absolute bg-red-950 rounded-lg cursor-pointer hover:bg-red-800 transition-colors">
        <span className="text-white text-base font-bold font-['Inter']">Delete</span>
      </button>
      <button className="w-24 h-7 left-[1254px] top-[1453px] absolute bg-red-950 rounded-lg cursor-pointer hover:bg-red-800 transition-colors">
        <span className="text-white text-base font-bold font-['Inter']">Delete</span>
      </button>
      <button className="w-24 h-7 left-[1254px] top-[1733px] absolute bg-red-950 rounded-lg cursor-pointer hover:bg-red-800 transition-colors">
        <span className="text-white text-base font-bold font-['Inter']">Delete</span>
      </button>

      {/* Price labels */}
      <div className="left-[1267px] top-[731px] absolute text-center justify-start text-white text-base font-bold font-['Inter']">N45,000</div>
      <div className="left-[1267px] top-[1011px] absolute text-center justify-start text-white text-base font-bold font-['Inter']">N45,000</div>
      <div className="left-[1267px] top-[1291px] absolute text-center justify-start text-white text-base font-bold font-['Inter']">N45,000</div>
      <div className="left-[1267px] top-[1571px] absolute text-center justify-start text-white text-base font-bold font-['Inter']">N45,000</div>

      {/* Item names */}
      <div className="left-[1045px] top-[715px] absolute text-center justify-start text-black text-2xl font-bold font-['Inter']">Red Dress </div>
      <div className="left-[1043px] top-[995px] absolute text-center justify-start text-black text-2xl font-bold font-['Inter']">Yellow Dress </div>
      <div className="left-[1039px] top-[1275px] absolute text-center justify-start text-black text-2xl font-bold font-['Inter']">Black Dress </div>
      <div className="left-[1041px] top-[1555px] absolute text-center justify-start text-black text-2xl font-bold font-['Inter']">PItch Dress </div>

      {/* Totals */}
      <div className="left-[829px] top-[1835px] absolute text-center justify-start text-black text-2xl font-bold font-['Inter']">Sub Total</div>
      <div className="left-[831px] top-[1884px] absolute text-center justify-start text-black text-2xl font-bold font-['Inter']">Discount</div>
      <div className="left-[829px] top-[1929px] absolute text-center justify-start text-black text-4xl font-bold font-['Inter']">Total</div>
      <div className="left-[1199px] top-[1929px] absolute text-center justify-start text-black text-4xl font-bold font-['Inter']">180,000</div>

      {/* Section headings */}
      <div className="w-60 h-24 left-[113px] top-[619px] absolute justify-start text-black text-2xl font-bold font-['Inter'] leading-[120px]">Contact Information</div>
      <div className="left-[113px] top-[835px] absolute justify-start text-black text-2xl font-bold font-['Inter'] leading-[120px]">Shipping Information</div>
      <div className="left-[819px] top-[599px] absolute justify-start text-black text-2xl font-bold font-['Inter'] leading-[120px]">Order Summary</div>

      {/* Item details */}
      <div className="left-[1045px] top-[763px] absolute justify-start text-black text-2xl font-normal font-['Inter'] leading-10">Size: 45<br/>Color: Red</div>
      <div className="left-[1045px] top-[1043px] absolute justify-start text-black text-2xl font-normal font-['Inter'] leading-10">Size: 45<br/>Color: Red</div>
      <div className="left-[1045px] top-[1323px] absolute justify-start text-black text-2xl font-normal font-['Inter'] leading-10">Size: 45<br/>Color: Red</div>
      <div className="left-[1045px] top-[1603px] absolute justify-start text-black text-2xl font-normal font-['Inter'] leading-10">Size: 45<br/>Color: Red</div>
      <div className="left-[1197px] top-[1835px] absolute justify-start text-black text-2xl font-normal font-['Inter'] leading-10">N200,000<br/>         10%</div>

      {/* Progress bar line */}
      <div className="w-[958px] h-0 left-[186px] top-[527px] absolute outline outline-4 outline-offset-[-2px] outline-rose-50" />

      {/* Order summary dividers */}
      <div className="w-[506px] h-0 left-[820px] top-[683px] absolute outline outline-2 outline-offset-[-1px] outline-red-950/50" />
      <div className="w-[506px] h-0 left-[820px] top-[969px] absolute outline outline-2 outline-offset-[-1px] outline-red-950/50" />
      <div className="w-[506px] h-0 left-[820px] top-[1250px] absolute outline outline-2 outline-offset-[-1px] outline-red-950/50" />
      <div className="w-[506px] h-0 left-[820px] top-[1531px] absolute outline outline-2 outline-offset-[-1px] outline-red-950/50" />
      <div className="w-[506px] h-0 left-[820px] top-[1815px] absolute outline outline-2 outline-offset-[-1px] outline-red-950/50" />

      {/* Progress dots */}
      <div className="size-3.5 left-[187px] top-[518px] absolute bg-red-950 rounded-full" />
      <div className="size-3.5 left-[503px] top-[518px] absolute bg-red-950 rounded-full" />
      <div className="size-3.5 left-[819px] top-[518px] absolute bg-red-950 rounded-full" />
      <div className="size-5 left-[817px] top-[516px] absolute rounded-full border border-red-950 blur-[1px]" />
      <div className="size-3.5 left-[1135px] top-[518px] absolute bg-red-950 rounded-full" />

      {/* Contact Information inputs */}
      {/* Your Name */}
      <div className="w-80 h-14 left-[104px] top-[704px] absolute bg-white rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] overflow-hidden">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full h-full px-4 bg-transparent text-black text-sm font-medium font-['Inter'] outline-none"
        />
      </div>
      {/* State */}
      <div className="w-80 h-14 left-[104px] top-[927px] absolute bg-white rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] overflow-hidden">
        <input
          type="text"
          placeholder="State"
          className="w-full h-full px-4 bg-transparent text-black text-sm font-medium font-['Inter'] outline-none"
        />
      </div>
      {/* Phone Number */}
      <div className="w-80 h-14 left-[104px] top-[779px] absolute bg-white rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] overflow-hidden">
        <input
          type="tel"
          placeholder="Your Phone Number"
          className="w-full h-full px-4 bg-transparent text-black text-sm font-medium font-['Inter'] outline-none"
        />
      </div>
      {/* Address */}
      <div className="w-80 h-14 left-[104px] top-[1002px] absolute bg-white rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] overflow-hidden">
        <input
          type="text"
          placeholder="Address"
          className="w-full h-full px-4 bg-transparent text-black text-sm font-medium font-['Inter'] outline-none"
        />
      </div>
      {/* Last Name */}
      <div className="w-80 h-14 left-[443px] top-[704px] absolute bg-white rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] overflow-hidden">
        <input
          type="text"
          placeholder="Last Name"
          className="w-full h-full px-4 bg-transparent text-black text-sm font-medium font-['Inter'] outline-none"
        />
      </div>
      {/* City */}
      <div className="w-80 h-14 left-[443px] top-[927px] absolute bg-white rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] overflow-hidden">
        <input
          type="text"
          placeholder="City"
          className="w-full h-full px-4 bg-transparent text-black text-sm font-medium font-['Inter'] outline-none"
        />
      </div>
      {/* Email Address */}
      <div className="w-80 h-14 left-[443px] top-[779px] absolute bg-white rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] overflow-hidden">
        <input
          type="email"
          placeholder="Email Address"
          className="w-full h-full px-4 bg-transparent text-black text-sm font-medium font-['Inter'] outline-none"
        />
      </div>
      {/* Postal Code */}
      <div className="w-80 h-14 left-[443px] top-[1002px] absolute bg-white rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] overflow-hidden">
        <input
          type="text"
          placeholder="Postal Code"
          className="w-full h-full px-4 bg-transparent text-black text-sm font-medium font-['Inter'] outline-none"
        />
      </div>

      {/* Product images */}
      <Image
        className="w-52 h-64 left-[817px] top-[701px] absolute rounded-lg object-cover"
        src="/images/Rectangle 179.png"
        alt="Red Dress"
        width={214}
        height={254}
      />
      <Image
        className="w-52 h-64 left-[817px] top-[981px] absolute rounded-lg object-cover"
        src="/images/Rectangle 175.png"
        alt="Yellow Dress"
        width={214}
        height={254}
      />
      <Image
        className="w-52 h-64 left-[817px] top-[1261px] absolute rounded-lg object-cover"
        src="/images/Rectangle 165.png"
        alt="Black Dress"
        width={214}
        height={254}
      />
      <Image
        className="w-52 h-64 left-[817px] top-[1541px] absolute rounded-lg object-cover"
        src="/images/Rectangle 183.png"
        alt="Pitch Dress"
        width={214}
        height={254}
      />

      {/* Quantity controls */}
      <div className="w-24 h-8 left-[1045px] top-[895px] absolute rounded-md border-2 border-red-950 flex items-center justify-between px-2">
        <button className="text-red-950 text-xl font-bold font-['Inter'] cursor-pointer leading-none">-</button>
        <span className="text-red-950 text-base font-bold font-['Inter']">1</span>
        <button className="text-red-950 text-xl font-bold font-['Inter'] cursor-pointer leading-none">+</button>
      </div>
      <div className="w-24 h-8 left-[1045px] top-[1175px] absolute rounded-md border-2 border-red-950 flex items-center justify-between px-2">
        <button className="text-red-950 text-xl font-bold font-['Inter'] cursor-pointer leading-none">-</button>
        <span className="text-red-950 text-base font-bold font-['Inter']">1</span>
        <button className="text-red-950 text-xl font-bold font-['Inter'] cursor-pointer leading-none">+</button>
      </div>
      <div className="w-24 h-8 left-[1045px] top-[1455px] absolute rounded-md border-2 border-red-950 flex items-center justify-between px-2">
        <button className="text-red-950 text-xl font-bold font-['Inter'] cursor-pointer leading-none">-</button>
        <span className="text-red-950 text-base font-bold font-['Inter']">1</span>
        <button className="text-red-950 text-xl font-bold font-['Inter'] cursor-pointer leading-none">+</button>
      </div>
      <div className="w-24 h-8 left-[1045px] top-[1735px] absolute rounded-md border-2 border-red-950 flex items-center justify-between px-2">
        <button className="text-red-950 text-xl font-bold font-['Inter'] cursor-pointer leading-none">-</button>
        <span className="text-red-950 text-base font-bold font-['Inter']">1</span>
        <button className="text-red-950 text-xl font-bold font-['Inter'] cursor-pointer leading-none">+</button>
      </div>

      {/* Payment card section */}
      <div className="w-[664px] h-[712px] left-[105px] top-[1108px] absolute bg-gradient-to-b from-rose-50 from-[7%] via-stone-500 via-[33%] to-red-950 to-[93%] rounded-[20px] border border-black" />

      {/* Payment logos */}
      <Image
        className="w-36 h-14 left-[186px] top-[1155px] absolute rounded-2xl shadow-[0px_15px_7.5px_0px_rgba(0,0,0,0.25)] object-cover"
        src="/images/Rectangle 188.png"
        alt="PayPal"
        width={146}
        height={54}
      />
      <Image
        className="w-36 h-14 left-[357px] top-[1155px] absolute rounded-2xl shadow-[0px_15px_7.5px_0px_rgba(0,0,0,0.25)] object-cover"
        src="/images/Rectangle 187.png"
        alt="Verve"
        width={146}
        height={54}
      />
      <Image
        className="w-36 h-14 left-[528px] top-[1155px] absolute rounded-2xl shadow-[0px_15px_7.5px_0px_rgba(0,0,0,0.25)] object-cover"
        src="/images/Rectangle 186.png"
        alt="MasterCard"
        width={146}
        height={54}
      />

      {/* Card form labels */}
      <div className="left-[132px] top-[1230px] absolute justify-start text-rose-50 text-2xl font-bold font-['Inter'] leading-[120px]">Candidate&apos;s Name</div>
      <div className="left-[132px] top-[1333px] absolute justify-start text-rose-50 text-2xl font-bold font-['Inter'] leading-[120px]">Card Number</div>
      <div className="left-[132px] top-[1439px] absolute justify-start text-rose-50 text-2xl font-bold font-['Inter'] leading-[120px]">Expiration Date</div>
      <div className="left-[474px] top-[1439px] absolute justify-start text-rose-50 text-2xl font-bold font-['Inter'] leading-[120px]">CVC</div>

      {/* Card holder name input */}
      <div className="w-[626px] h-14 left-[127px] top-[1309px] absolute bg-white/95 rounded-[10px] shadow-[0px_8px_4px_0px_rgba(0,0,0,0.25)] overflow-hidden">
        <input
          type="text"
          placeholder="Full name on card"
          className="w-full h-full px-4 bg-transparent text-black text-sm font-medium font-['Inter'] outline-none"
        />
      </div>

      {/* Card number input */}
      <div className="w-[626px] h-14 left-[127px] top-[1411px] absolute bg-white/95 rounded-[10px] shadow-[0px_8px_4px_0px_rgba(0,0,0,0.25)] overflow-hidden">
        <input
          type="text"
          placeholder="XXXX  XXXX  XXXX  XXXX"
          maxLength={19}
          className="w-full h-full px-4 bg-transparent text-black text-sm font-medium font-['Inter'] outline-none tracking-widest"
        />
      </div>

      {/* Expiry date input */}
      <div className="w-56 h-10 left-[132px] top-[1523px] absolute bg-white rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] overflow-hidden">
        <input
          type="text"
          placeholder="MM / YY"
          maxLength={5}
          className="w-full h-full px-4 bg-transparent text-black text-sm font-medium font-['Inter'] outline-none"
        />
      </div>

      {/* CVC input */}
      <div className="w-56 h-10 left-[476px] top-[1523px] absolute bg-white rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] overflow-hidden">
        <input
          type="text"
          placeholder="CVC"
          maxLength={3}
          className="w-full h-full px-4 bg-transparent text-black text-sm font-medium font-['Inter'] outline-none"
        />
      </div>

      {/* PAY NOW button */}
      <div className="w-96 h-16 left-[232px] top-[1588px] absolute bg-gradient-to-r from-white to-red-950 rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <button className="left-[232px] top-[1588px] w-96 h-16 absolute flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity">
        <span className="text-white text-3xl font-bold font-['Inter']">PAY NOW</span>
      </button>

      {/* Proceed to Payment button */}
      <div className="w-96 h-12 left-[871px] top-[1993px] absolute bg-red-950 rounded-xl" />
      <Link href="/payment">
        <button className="left-[871px] top-[1993px] w-96 h-12 absolute flex items-center justify-center cursor-pointer hover:bg-red-800 transition-colors rounded-xl">
          <span className="text-rose-50 text-xl font-bold font-['Inter']">Proceed to Payment</span>
        </button>
      </Link>

      <div className="w-4 h-6 left-[1324.50px] top-[1774px] absolute outline outline-4 outline-offset-[-2px] outline-red-950" />
    </div>
  );
}