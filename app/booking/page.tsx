"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function BookingPage() {
  const router = useRouter();

  return (
    <div className="w-[1440px] h-[3029px] relative bg-white overflow-hidden">
      <Link href="/"><div className="left-[512px] top-[58px] absolute justify-start text-red-950 text-2xl font-normal font-['Inter']">Home</div></Link>
      <Link href="/new-arrivals"><div className="left-[627px] top-[58px] absolute justify-start text-red-950 text-2xl font-normal font-['Inter']">New Arrivals</div></Link>
      <Link href="/gallery"><div className="left-[796px] top-[58px] absolute justify-start text-red-950 text-2xl font-normal font-['Inter']">Gallery</div></Link>
      <div className="w-[1493px] h-80 left-[-46px] top-[691px] absolute bg-rose-50" />
      <div className="w-16 h-0 left-[26px] top-[1039px] absolute outline outline-1 outline-offset-[-0.50px] outline-black" />
      <div className="w-12 h-0 left-[26px] top-[1733px] absolute outline outline-1 outline-offset-[-0.50px] outline-black" />
      <div className="w-[468px] h-9 left-[35px] top-[1073px] absolute justify-start text-black text-4xl font-semibold font-['Inter']">Tell Us About Yourself</div>
      <div className="w-11 h-0 left-[1096px] top-[1756px] absolute outline outline-1 outline-offset-[-0.50px] outline-red-950" />
      <div className="left-[1161px] top-[1741px] absolute justify-start text-red-950 text-xl font-medium font-['Inter']">WHAT TO EXPECT</div>
      <div className="left-[1126px] top-[1781px] absolute justify-start text-red-950 text-xl font-medium font-['Inter']">45-minute initial Consultation</div>
      <div className="left-[1126px] top-[1839px] absolute justify-start text-red-950 text-xl font-medium font-['Inter']">Full measurement session</div>
      <div className="left-[1126px] top-[1899px] absolute justify-start text-red-950 text-xl font-medium font-['Inter']">Fabric and style guidance</div>
      <div className="left-[1126px] top-[1962px] absolute justify-start text-red-950 text-xl font-medium font-['Inter']">No obligation to commit</div>
      <div className="w-[468px] h-9 left-[51px] top-[860px] absolute justify-start text-black text-4xl font-bold font-['Inter']">Book Online</div>
      <div className="w-[468px] h-9 left-[500px] top-[860px] absolute justify-start text-black text-4xl font-bold font-['Inter']">Fitting</div>
      <div className="w-[468px] h-9 left-[980px] top-[860px] absolute justify-start text-black text-4xl font-bold font-['Inter']">Collection</div>
      <div className="w-20 h-5 left-[49px] top-[1129px] absolute justify-start text-black text-xl font-bold font-['Inter']">FIRST NAME</div>
      <div className="left-[101px] top-[1029px] absolute justify-start text-black text-xl font-bold font-['Inter']">YOUR DETAILS</div>
      <div className="left-[51px] top-[908px] absolute justify-start text-red-950 text-xl font-light font-['Inter']">Fill in your  details and preferrred Date</div>
      <div className="left-[500px] top-[908px] absolute justify-start text-red-950 text-xl font-light font-['Inter']">Try n your garment and every detail</div>
      <div className="left-[980px] top-[908px] absolute justify-start text-red-950 text-xl font-light font-['Inter']">Pick up your perfectly finished piece</div>
      <div className="w-48 h-5 left-[81px] top-[1721px] absolute justify-start text-black text-xl font-bold font-['Inter']">SCHEDULE</div>
      <div className="w-20 h-5 left-[560px] top-[1130px] absolute justify-start text-black text-xl font-bold font-['Inter']">LAST NAME</div>
      <div className="w-28 h-5 left-[55px] top-[1314px] absolute justify-start text-black text-xl font-bold font-['Inter']">EMAIL ADDRESS</div>
      <div className="w-64 h-5 left-[52px] top-[1755px] absolute justify-start text-black text-xl font-bold font-['Inter']">PREFERED DATE</div>
      <div className="w-32 h-5 left-[52px] top-[1894px] absolute justify-start text-black text-xl font-bold font-['Inter']">AVALIABLE SLOTS</div>
      <div className="w-64 h-5 left-[49px] top-[2034px] absolute justify-start text-black text-xl font-bold font-['Inter']">ADDITIONAL NOTES</div>
      <div className="w-48 h-5 left-[556px] top-[1755px] absolute justify-start text-black text-xl font-bold font-['Inter']">PREFERED TIME</div>
      <div className="w-36 h-5 left-[55px] top-[1474px] absolute justify-start text-black text-xl font-bold font-['Inter']">SELECT A SERVICES</div>
      <div className="w-28 h-5 left-[556px] top-[1314px] absolute justify-start text-black text-xl font-bold font-['Inter']">PHONE NUMBER</div>
      <Link href="/about"><div className="left-[905px] top-[58px] absolute justify-start text-red-950 text-2xl font-normal font-['Inter']">About</div></Link>
      <Link href="/contact"><div className="left-[999px] top-[58px] absolute justify-start text-red-950 text-2xl font-normal font-['Inter']">Contact</div></Link>
      <div className="w-72 h-20 left-[1140px] top-[17px] absolute bg-red-950 rounded-[40px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <Link href="/booking"><div className="left-[1175px] top-[35px] absolute justify-start text-rose-50 text-4xl font-bold font-['Inter']">Book Fitting</div></Link>

      {/* Hero image */}
      <Image
        className="w-[1566px] h-[587px] left-[-53px] top-[100px] absolute shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] object-cover"
        src="/images/Rectangle 2 (1).png"
        width={1566}
        height={587}
        alt="Fashion designer sketching"
      />

      <div className="w-[1128px] h-24 left-[138px] top-[637px] absolute bg-red-950 rounded-[35px] shadow-[0px_8px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="w-[906px] h-40 left-[339px] top-[293px] absolute justify-start text-white text-9xl font-bold font-['Inter'] leading-[120px]">Book a Fitting</div>
      <div className="left-[209px] top-[689px] absolute justify-start text-yellow-200 text-base font-normal font-['Anek_Kannada']">On Orders over 15</div>
      <div className="left-[463px] top-[689px] absolute justify-start text-yellow-200 text-base font-normal font-['Anek_Kannada']">30-day return policy</div>
      <div className="left-[725px] top-[689px] absolute justify-start text-yellow-200 text-base font-normal font-['Anek_Kannada']">100% secure checkout</div>
      <div className="left-[1012px] top-[689px] absolute justify-start text-yellow-200 text-base font-normal font-['Anek_Kannada']">unlimited amount of order</div>
      <div className="left-[198px] top-[660px] absolute justify-start text-rose-50 text-2xl font-bold font-['Inter']">Free Shipping</div>
      <div className="left-[452px] top-[660px] absolute justify-start text-rose-50 text-2xl font-bold font-['Inter']">Easy Returns</div>
      <div className="left-[714px] top-[660px] absolute justify-start text-rose-50 text-2xl font-bold font-['Inter']">Secure Payment</div>
      <div className="left-[1001px] top-[660px] absolute justify-start text-rose-50 text-2xl font-bold font-['Inter']">Unlimited order</div>

      {/* FIRST NAME input */}
      <div className="w-[484px] h-24 left-[40px] top-[1156px] absolute bg-red-50 rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] border-black">
        <input
          type="text"
          placeholder="Enter first name"
          className="w-full h-full px-4 pt-6 bg-transparent text-black text-base font-['Inter'] outline-none rounded-2xl"
        />
      </div>

      {/* EMAIL ADDRESS input */}
      <div className="w-[484px] h-24 left-[40px] top-[1342px] absolute bg-red-50 rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] border-black">
        <input
          type="email"
          placeholder="Enter email address"
          className="w-full h-full px-4 pt-6 bg-transparent text-black text-base font-['Inter'] outline-none rounded-2xl"
        />
      </div>

      {/* SELECT SERVICES left */}
      <div className="w-[484px] h-20 left-[40px] top-[1501px] absolute bg-red-50 rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] border border-red-950">
        <select className="w-full h-full px-4 bg-transparent text-black text-base font-['Inter'] outline-none rounded-2xl appearance-none">
          <option value="">Custom Tailoring</option>
          <option value="alterations">Alterations</option>
          <option value="bridal">Bridal Wear</option>
          <option value="corporate">Corporate Wear</option>
        </select>
      </div>

      {/* SELECT SERVICES right */}
      <div className="w-[484px] h-20 left-[540px] top-[1501px] absolute bg-red-50 rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] border border-red-950">
        <select className="w-full h-full px-4 bg-transparent text-black text-base font-['Inter'] outline-none rounded-2xl appearance-none">
          <option value="">Select occasion</option>
          <option value="casual">Casual</option>
          <option value="formal">Formal</option>
          <option value="wedding">Wedding</option>
        </select>
      </div>

      {/* Radio left col */}
      <div className="w-[484px] h-20 left-[40px] top-[1598px] absolute bg-white rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] border border-red-950 flex items-center px-4 gap-3">
        <input type="radio" name="genderLeft" id="maleLeft" className="accent-red-950 w-5 h-5" />
        <label htmlFor="maleLeft" className="text-black text-base font-['Inter']">Male</label>
        <input type="radio" name="genderLeft" id="femaleLeft" className="accent-red-950 w-5 h-5 ml-6" />
        <label htmlFor="femaleLeft" className="text-black text-base font-['Inter']">Female</label>
      </div>

      {/* PREFERRED DATE input */}
      <div className="w-[484px] h-20 left-[40px] top-[1785px] absolute bg-red-50 rounded-lg shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] border border-red-950">
        <input
          type="date"
          className="w-full h-full px-4 bg-transparent text-black text-base font-['Inter'] outline-none rounded-lg"
        />
      </div>

      {/* ADDITIONAL NOTES textarea */}
      <div className="w-[978px] h-20 left-[40px] top-[2065px] absolute bg-red-50 rounded-lg shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] border border-red-950/30">
        <textarea
          placeholder="Add any special notes or requests..."
          className="w-full h-full px-4 py-3 bg-transparent text-black text-base font-['Inter'] outline-none rounded-lg resize-none"
        />
      </div>

      {/* CONFIRM APPOINTMENT button — redirects to /checkout */}
      <button
        onClick={() => router.push("/checkout")}
        className="w-[978px] h-20 left-[45px] top-[2162px] absolute bg-red-950 rounded-lg shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] border border-red-950 flex items-center justify-center cursor-pointer hover:bg-red-800 transition-colors"
      >
        <span className="w-96 h-6 text-center text-white text-2xl font-bold font-['Inter']">CONFIRM APPOINTMENT</span>
      </button>

      {/* Radio right col */}
      <div className="w-[484px] h-20 left-[540px] top-[1598px] absolute bg-white rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] border border-red-950 flex items-center px-4 gap-3">
        <input type="radio" name="genderRight" id="maleRight" className="accent-red-950 w-5 h-5" />
        <label htmlFor="maleRight" className="text-black text-base font-['Inter']">Male</label>
        <input type="radio" name="genderRight" id="femaleRight" className="accent-red-950 w-5 h-5 ml-6" />
        <label htmlFor="femaleRight" className="text-black text-base font-['Inter']">Female</label>
      </div>

      {/* PREFERRED TIME input */}
      <div className="w-[484px] h-20 left-[540px] top-[1785px] absolute bg-red-50 rounded-lg shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] border border-red-950">
        <input
          type="time"
          className="w-full h-full px-4 bg-transparent text-black text-base font-['Inter'] outline-none rounded-lg"
        />
      </div>

      {/* LAST NAME input */}
      <div className="w-[485px] h-24 left-[546px] top-[1156px] absolute bg-red-50 rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] border-black">
        <input
          type="text"
          placeholder="Enter last name"
          className="w-full h-full px-4 pt-6 bg-transparent text-black text-base font-['Inter'] outline-none rounded-2xl"
        />
      </div>

      {/* PHONE NUMBER input */}
      <div className="w-[485px] h-24 left-[546px] top-[1342px] absolute bg-red-50 rounded-2xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] border-black">
        <input
          type="tel"
          placeholder="Enter phone number"
          className="w-full h-full px-4 pt-6 bg-transparent text-black text-base font-['Inter'] outline-none rounded-2xl"
        />
      </div>

      {/* Checkbox indicators */}
      <div className="size-6 left-[68px] top-[1526px] absolute bg-red-950" />
      <div className="size-6 left-[68px] top-[1622px] absolute bg-white border border-black" />
      <div className="size-6 left-[573px] top-[1622px] absolute bg-white border border-black" />
      <div className="size-6 left-[573px] top-[1526px] absolute bg-white border border-black" />

      {/* Time slot buttons */}
      <div className="w-36 h-16 left-[46px] top-[1922px] absolute bg-white rounded-md border border-red-950" />
      <div className="w-36 h-16 left-[215px] top-[1922px] absolute bg-white rounded-md border border-red-950" />
      <div className="w-36 h-16 left-[383px] top-[1922px] absolute bg-red-950 rounded-md border border-red-950" />
      <div className="w-36 h-16 left-[553px] top-[1922px] absolute bg-white rounded-md border border-red-950" />
      <div className="w-36 h-16 left-[722px] top-[1922px] absolute bg-white rounded-md border border-red-950" />
      <div className="w-36 h-16 left-[882px] top-[1922px] absolute bg-white rounded-md border border-red-950" />

      <div className="w-0 h-[1164.01px] left-[1071px] top-[1073px] absolute outline outline-1 outline-offset-[-0.50px] outline-red-950" />

      {/* Map image */}
      <Image
        className="w-80 h-48 left-[1105px] top-[1140px] absolute rounded-lg object-cover"
        src="/images/Rectangle 159.png"
        width={317}
        height={185}
        alt="Location map"
      />

      <div className="w-64 h-0 left-[1129px] top-[1705.50px] absolute outline outline-1 outline-offset-[-0.50px] outline-red-950" />
      <div className="w-64 h-0 left-[1129px] top-[2103px] absolute outline outline-1 outline-offset-[-0.50px] outline-red-950" />
      <div className="left-[51px] top-[783px] absolute justify-start text-red-950 text-6xl font-semibold font-['Inter']">01</div>
      <div className="left-[500px] top-[784px] absolute justify-start text-red-950 text-6xl font-semibold font-['Inter']">02</div>
      <div className="left-[985px] top-[783px] absolute justify-start text-red-950 text-6xl font-semibold font-['Inter']">03</div>
      <div className="w-0 h-40 left-[455px] top-[776px] absolute outline outline-1 outline-offset-[-0.50px] outline-red-950" />
      <div className="w-0 h-40 left-[949px] top-[776px] absolute outline outline-1 outline-offset-[-0.50px] outline-red-950" />

      {/* Bullet dots */}
      <div className="size-5 left-[1090px] top-[1781px] absolute bg-red-950 rounded-full" />
      <div className="w-4 h-3.5 left-[1090px] top-[1784px] absolute bg-rose-50 rounded-full" />
      <div className="size-5 left-[1090px] top-[1841px] absolute bg-red-950 rounded-full" />
      <div className="w-4 h-3.5 left-[1090px] top-[1844px] absolute bg-rose-50 rounded-full" />
      <div className="size-5 left-[1090px] top-[1901px] absolute bg-red-950 rounded-full" />
      <div className="w-4 h-3.5 left-[1090px] top-[1904px] absolute bg-rose-50 rounded-full" />
      <div className="size-5 left-[1090px] top-[1961px] absolute bg-red-950 rounded-full" />
      <div className="w-4 h-3.5 left-[1090px] top-[1964px] absolute bg-rose-50 rounded-full" />

      {/* Time slot labels */}
      <div className="left-[69px] top-[1944px] absolute justify-start text-black text-2xl font-medium font-['Inter']">9:00 AM</div>
      <div className="left-[235px] top-[1944px] absolute justify-start text-black text-2xl font-medium font-['Inter']">10:00 AM</div>
      <div className="left-[401px] top-[1944px] absolute justify-start text-rose-50 text-2xl font-medium font-['Inter']">11:00 AM</div>
      <div className="left-[567px] top-[1944px] absolute justify-start text-black text-2xl font-medium font-['Inter']">12:00 PM</div>
      <div className="left-[733px] top-[1944px] absolute justify-start text-black text-2xl font-medium font-['Inter']">2:00 AM</div>
      <div className="left-[899px] top-[1944px] absolute justify-start text-black text-2xl font-medium font-['Inter']">3:00 AM</div>

      {/* Footer */}
      <div className="w-[1505px] h-96 left-[-23px] top-[2588px] absolute bg-red-950 shadow-[0px_6px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="w-[1306.50px] h-0 left-[67px] top-[3005px] absolute outline outline-1 outline-offset-[-0.50px] outline-rose-50" />
      <div className="left-[34px] top-[2873px] absolute justify-start text-white text-2xl font-medium font-['Inter']">Subscribe to our newsletter</div>
      <div className="w-80 left-[34px] top-[2902px] absolute justify-start text-white text-xs font-medium font-['Inter']">join our email newsletter to receive the latest product updates and receive 10% off your first order</div>
      <div className="w-80 h-8 left-[33px] top-[2951px] absolute opacity-95 bg-red-50 rounded-xl" />
      <div className="left-[40px] top-[2959px] absolute justify-start text-black/30 text-xs font-medium font-['Inter']">Email address</div>
      <div className="w-20 h-6 left-[251px] top-[2955px] absolute bg-red-950 rounded-xl" />
      <div className="left-[274px] top-[2959px] absolute justify-start text-white text-xs font-medium font-['Inter']">Submit</div>
      <div className="left-[523px] top-[2635px] absolute justify-start text-white text-2xl font-semibold font-['Inter']">CONTACT </div>
      <div className="left-[784px] top-[2633px] absolute justify-start text-white text-2xl font-semibold font-['Inter']">PAGES</div>
      <div className="left-[987px] top-[2635px] absolute justify-start text-white text-2xl font-semibold font-['Inter']">HELP &amp; SUPPORT</div>
      <div className="left-[1257px] top-[2635px] absolute justify-start text-white text-2xl font-semibold font-['Inter']">FOLLOW US</div>
      <div className="left-[785px] top-[2659px] absolute justify-start text-white text-base font-semibold font-['Inter'] leading-9">Search<br/>About Us<br/>Contact Us<br/>Blog<br/>All Collection</div>
      <div className="left-[987px] top-[2666px] absolute justify-start text-white text-base font-semibold font-['Inter'] leading-8">Contact Us<br/>cart products<br/>FAQ&apos;S<br/>All Collection</div>
      <div className="left-[1257px] top-[2666px] absolute justify-start text-white text-base font-semibold font-['Inter'] leading-8">Instagram<br/>Behance<br/>Pinterest<br/>Tiktok</div>
      <div className="left-[523px] top-[2677px] absolute justify-start text-white text-base font-semibold font-['Inter'] leading-8">+234 123456789<br/>example@gmail.com</div>
      <div className="left-[26px] top-[2661px] absolute opacity-40 justify-start text-white text-6xl font-semibold font-['Inter'] leading-8">G-STITCHES</div>
      <div className="left-[915px] top-[2899px] absolute opacity-40 justify-start text-white text-6xl font-semibold font-['Inter'] leading-8">G-STITCHES</div>
      <div className="left-[26px] top-[2707px] absolute opacity-70 justify-start text-white text-2xl font-semibold font-['Inter'] leading-8">2025 G-STITCHES all right reserved</div>

      {/* Testimonial card */}
      <div className="w-80 h-64 left-[1089px] top-[2115px] absolute bg-rose-50 rounded-2xl" />
      <div className="w-80 h-0 left-[1090px] top-[2304px] absolute bg-rose-50 outline outline-1 outline-offset-[-0.50px] outline-red-950" />
      <div className="w-64 h-16 left-[1137px] top-[2183px] absolute text-center justify-start text-black text-xs font-bold font-['Inter']">&quot;Lorem ipsum dolor sit amet, consectetur adipiscing elit. <br/>Sed do eiusmod tempor incididunt ut labore et dolore&quot;</div>

      {/* Profile image */}
      <Image
        className="w-14 h-12 left-[1109px] top-[2313px] absolute rounded-full object-cover"
        src="/images/Ellipse 11.png"
        width={55}
        height={49}
        alt="Stephanie Hebrew profile photo"
      />

      <div className="w-64 left-[1106px] top-[2329px] absolute text-center justify-start text-black text-xs font-bold font-['Inter']">Stephanie Hebrew</div>
      <div className="w-64 left-[1076px] top-[2344px] absolute text-center justify-start text-black text-xs font-normal font-['Jim_Nightshade']">CEO, Tech com.</div>

      {/* Logo icon group images */}
      <Image src="/images/Group 1.png" width={32} height={32} alt="G-Stitches icon" className="left-[160px] top-[660px] absolute" />
      <Image src="/images/Group 2.png" width={32} height={32} alt="G-Stitches icon" className="left-[413px] top-[660px] absolute" />
      <Image src="/images/Group 3.png" width={32} height={32} alt="G-Stitches icon" className="left-[676px] top-[660px] absolute" />
      <Image src="/images/Group 4.png" width={32} height={32} alt="G-Stitches icon" className="left-[963px] top-[660px] absolute" />
    </div>
  );
}