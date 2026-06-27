"use client";

import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="w-[1440px] h-[3256px] relative bg-white overflow-hidden">
      {/* Navbar */}
      <Link href="/" className="left-[514px] top-[43px] absolute justify-start text-red-950 text-2xl font-normal font-['Inter']">
        Home
      </Link>
      <div className="left-[629px] top-[43px] absolute justify-start text-red-950 text-2xl font-normal font-['Inter']">
        New Arrivals
      </div>
      <Link href="/gallery" className="left-[798px] top-[43px] absolute justify-start text-red-950 text-2xl font-normal font-['Inter']">
        Gallery
      </Link>
      <Link href="/about" className="left-[907px] top-[43px] absolute justify-start text-red-950 text-2xl font-normal font-['Inter']">
        About
      </Link>
      <Link href="/contact" className="left-[1001px] top-[43px] absolute justify-start text-red-950 text-2xl font-normal font-['Inter']">
        Contact
      </Link>
      <div className="w-72 h-20 left-[1142px] top-[10px] absolute bg-red-950 rounded-[40px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
<Link href="/booking"><div className="left-[1175px] top-[35px] absolute justify-start text-rose-50 text-4xl font-bold font-['Inter']">Book Fitting</div></Link>

      {/* Hero image */}
      <Image
        className="w-[1566px] h-[587px] left-[-51px] top-[85px] absolute object-cover"
        src="/images/Rectangle 32.png"
        alt="Hero banner — sewing thread and fabric"
        width={1566}
        height={587}
        priority
      />

      {/* About section images */}
      <Image
        className="w-[649px] h-[641px] left-[760px] top-[758px] absolute rounded-[53px] object-cover"
        src="/images/Rectangle 37.png"
        alt="Model in burgundy crystal-embellished gown"
        width={649}
        height={641}
      />
      <Image
        className="w-[658px] h-[714px] left-[23px] top-[1586px] absolute rounded-[53px] object-cover"
        src="/images/Rectangle 38.png"
        alt="Model in printed Ankara mermaid gown"
        width={658}
        height={714}
      />

      {/* Decorative panel behind copy block */}
      <div className="w-[1115px] h-[662px] left-[888px] top-[708px] absolute origin-top-left rotate-180 bg-rose-50 outline outline-2 outline-offset-[-1px]" />
      <div className="w-[1115px] h-[662px] left-[877px] top-[712px] absolute origin-top-left rotate-180 bg-red-950 outline outline-2 outline-offset-[-1px]" />

      {/* Perks bar */}
      <div className="w-[1128px] h-24 left-[140px] top-[622px] absolute bg-red-950 rounded-[35px] shadow-[0px_8px_4px_0px_rgba(0,0,0,0.25)]" />

      {/* Copy blocks */}
      <div className="w-[739px] left-[34px] top-[769px] absolute justify-start text-black text-5xl font-normal font-['Inter']">
        Lorem ipsum dolor sit amet,elitelitelitelit <br />
        consectetur adipiscing elit. <br />
        Sed do eiusmod tempor incididunt elitelitelitelit
        <br />
        ut labore et dolore magna aliqua. elitelitelitelit
        <br />
        Ut enim ad minim veniam, quis nostrud exercitation
      </div>
      <div className="w-[739px] left-[723px] top-[1597px] absolute justify-start text-black text-5xl font-normal font-['Inter']">
        Lorem ipsum dolor sit elitelitelitelitelitelitamet, <br />
        consectetur adipiscing elitelitelitelitelitelitelitelit. <br />
        Sed do eiusmod tempor incididunt <br />
        ut labore et dolore magna elitelitelitelitaliqua. <br />
        Ut enim ad minim veniam, quis nostrud exercitation
      </div>

      {/* Perks labels */}
      <div className="left-[226px] top-[674px] absolute justify-start text-yellow-200 text-base font-normal font-['Anek_Kannada']">
        On Orders over 15
      </div>
      <div className="left-[480px] top-[674px] absolute justify-start text-yellow-200 text-base font-normal font-['Anek_Kannada']">
        30-day return policy
      </div>
      <div className="left-[742px] top-[674px] absolute justify-start text-yellow-200 text-base font-normal font-['Anek_Kannada']">
        100% secure checkout
      </div>
      <div className="left-[1029px] top-[674px] absolute justify-start text-yellow-200 text-base font-normal font-['Anek_Kannada']">
        unlimited amount of order
      </div>
      <div className="left-[215px] top-[645px] absolute justify-start text-rose-50 text-2xl font-bold font-['Inter']">
        Free Shipping
      </div>
      <div className="left-[469px] top-[645px] absolute justify-start text-rose-50 text-2xl font-bold font-['Inter']">
        Easy Returns
      </div>
      <div className="left-[731px] top-[645px] absolute justify-start text-rose-50 text-2xl font-bold font-['Inter']">
        Secure Payment
      </div>
      <div className="left-[1018px] top-[645px] absolute justify-start text-rose-50 text-2xl font-bold font-['Inter']">
        Unlimited order
      </div>

      {/* Testimonials section */}
      <div className="w-[1440px] h-96 left-[1px] top-[2348px] absolute bg-black shadow-[0px_6px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="left-[606px] top-[2397px] absolute justify-start text-rose-50 text-4xl font-bold font-['Inter']">
        Clients Review
      </div>
      <div className="left-[665px] top-[2368px] absolute justify-start text-white text-2xl font-bold font-['Inter']">
        Testimonials
      </div>
      <div className="w-32 h-0 left-[519px] top-[2383px] absolute origin-top-left rotate-[-0.68deg] outline outline-2 outline-offset-[-1px] outline-white" />
      <div className="w-32 h-0 left-[853px] top-[2383px] absolute origin-top-left rotate-[-0.68deg] outline outline-2 outline-offset-[-1px] outline-white" />

      {/* Testimonial cards */}
      <div className="w-96 h-72 left-[60px] top-[2462px] absolute bg-rose-50 rounded-3xl" />
      <div className="w-96 h-72 left-[515px] top-[2462px] absolute bg-rose-50 rounded-3xl" />
      <div className="w-96 h-72 left-[970px] top-[2462px] absolute bg-rose-50 rounded-3xl" />

      <Image
        className="w-20 h-16 left-[81px] top-[2665px] absolute rounded-full object-cover"
        src="/images/Ellipse 10.png"
        alt="Stephanie Hebrew"
        width={77}
        height={71}
      />
      <Image
        className="w-20 h-16 left-[526px] top-[2665px] absolute rounded-full object-cover"
        src="/images/Ellipse 9.png"
        alt="Stephanie Hebrew"
        width={77}
        height={71}
      />
      <Image
        className="w-20 h-16 left-[978px] top-[2665px] absolute rounded-full object-cover"
        src="/images/Ellipse 8.png"
        alt="Stephanie Hebrew"
        width={77}
        height={71}
      />

      <div className="w-96 h-0 left-[60px] top-[2653px] absolute bg-rose-50 outline outline-1 outline-offset-[-0.50px] outline-red-950" />
      <div className="w-96 h-0 left-[514px] top-[2653px] absolute outline outline-1 outline-offset-[-0.50px] outline-red-950" />
      <div className="w-96 h-0 left-[968px] top-[2653px] absolute outline outline-1 outline-offset-[-0.50px] outline-red-950" />

      <div className="w-64 left-[123px] top-[2524px] absolute text-center justify-start text-black text-xs font-bold font-['Inter']">
        &ldquo;Lorem ipsum dolor sit amet, consectetur adipiscing elit. <br />
        Sed do eiusmod tempor incididunt ut labore et dolore&rdquo;
      </div>
      <div className="w-64 left-[578px] top-[2524px] absolute text-center justify-start text-black text-xs font-bold font-['Inter']">
        &ldquo;Lorem ipsum dolor sit amet, consectetur adipiscing elit. <br />
        Sed do eiusmod tempor incididunt ut labore et dolore&rdquo;
      </div>
      <div className="w-64 left-[1033px] top-[2524px] absolute text-center justify-start text-black text-xs font-bold font-['Inter']">
        &ldquo;Lorem ipsum dolor sit amet, consectetur adipiscing elit. <br />
        Sed do eiusmod tempor incididunt ut labore et dolore&rdquo;
      </div>

      <div className="w-64 left-[89px] top-[2690px] absolute text-center justify-start text-black text-xs font-bold font-['Inter']">
        Stephanie Hebrew
      </div>
      <div className="w-64 left-[544px] top-[2690px] absolute text-center justify-start text-black text-xs font-bold font-['Inter']">
        Stephanie Hebrew
      </div>
      <div className="w-64 left-[999px] top-[2690px] absolute text-center justify-start text-black text-xs font-bold font-['Inter']">
        Stephanie Hebrew
      </div>

      <div className="w-64 left-[59px] top-[2705px] absolute text-center justify-start text-black text-xs font-normal font-['Jim_Nightshade']">
        CEO, Tech com.
      </div>
      <div className="w-64 left-[518px] top-[2705px] absolute text-center justify-start text-black text-xs font-normal font-['Jim_Nightshade']">
        CEO, Tech com.
      </div>
      <div className="w-64 left-[969px] top-[2705px] absolute text-center justify-start text-black text-xs font-normal font-['Jim_Nightshade']">
        CEO, Tech com.
      </div>

      {/* About Us hero copy */}
      <div className="w-[906px] h-24 left-[19px] top-[205px] absolute justify-start text-white text-8xl font-bold font-['Inter']">
        ABOUT US
      </div>
      <div className="left-[34px] top-[328px] absolute justify-start text-rose-50 text-xl font-bold font-['Inter']">
        Trendy piece. Timeless Styles
        <br />
        G-Stitches has everything you need to look
        <br />
        and feel your Best.
      </div>

      {/* CTA buttons */}
      <div className="w-64 h-16 left-[21px] top-[488px] absolute bg-rose-50 rounded-[40px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="w-64 h-16 left-[21px] top-[484px] absolute bg-red-950 rounded-[40px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="w-80 h-16 left-[287px] top-[489px] absolute bg-red-950 rounded-[40px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="w-80 h-16 left-[287px] top-[484px] absolute bg-rose-50 rounded-[40px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <Link href="/" className="w-48 h-7 left-[58px] top-[495px] absolute justify-start text-rose-50 text-4xl font-bold font-['Inter']">
        Shop Now
      </Link>
      <div className="w-80 h-14 left-[312px] top-[498px] absolute justify-start text-red-950 text-3xl font-bold font-['Inter']">
        Explore Collections
      </div>

      {/* Footer */}
      <div className="w-[1505px] h-96 left-[-12px] top-[2815px] absolute bg-red-950 shadow-[0px_6px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="w-[1306.50px] h-0 left-[78px] top-[3232px] absolute outline outline-1 outline-offset-[-0.50px] outline-rose-50" />

      <div className="left-[45px] top-[3100px] absolute justify-start text-white text-2xl font-medium font-['Inter']">
        Subscribe to our newsletter
      </div>
      <div className="w-80 left-[45px] top-[3129px] absolute justify-start text-white text-xs font-medium font-['Inter']">
        join our email newsletter to receive the latest product updates and
        receive 10% off your first order
      </div>
      <div className="w-80 h-8 left-[44px] top-[3178px] absolute opacity-95 bg-red-50 rounded-xl" />
      <div className="left-[51px] top-[3186px] absolute justify-start text-black/30 text-xs font-medium font-['Inter']">
        Email address
      </div>
      <div className="w-20 h-6 left-[262px] top-[3182px] absolute bg-red-950 rounded-xl" />
      <div className="left-[285px] top-[3186px] absolute justify-start text-white text-xs font-medium font-['Inter']">
        Submit
      </div>

      <div className="left-[534px] top-[2862px] absolute justify-start text-white text-2xl font-semibold font-['Inter']">
        CONTACT
      </div>
      <div className="left-[795px] top-[2860px] absolute justify-start text-white text-2xl font-semibold font-['Inter']">
        PAGES
      </div>
      <div className="left-[998px] top-[2862px] absolute justify-start text-white text-2xl font-semibold font-['Inter']">
        HELP &amp; SUPPORT
      </div>
      <div className="left-[1268px] top-[2862px] absolute justify-start text-white text-2xl font-semibold font-['Inter']">
        FOLLOW US
      </div>

      <div className="left-[796px] top-[2886px] absolute justify-start text-white text-base font-semibold font-['Inter'] leading-9">
        Search
        <br />
        <Link href="/about" style={{ color: 'white' }}>About Us</Link>
        <br />
        Contact Us
        <br />
        Blog
        <br />
        All Collection
      </div>
      <div className="left-[998px] top-[2893px] absolute justify-start text-white text-base font-semibold font-['Inter'] leading-8">
        Contact Us
        <br />
        cart products
        <br />
        FAQ&rsquo;S
        <br />
        All Collection
      </div>
      <div className="left-[1268px] top-[2893px] absolute justify-start text-white text-base font-semibold font-['Inter'] leading-8">
        Instagram
        <br />
        Behance
        <br />
        Pinterest
        <br />
        Tiktok
      </div>
      <div className="left-[534px] top-[2904px] absolute justify-start text-white text-base font-semibold font-['Inter'] leading-8">
        +234 123456789
        <br />
        example@gmail.com
      </div>

      <div className="left-[37px] top-[2888px] absolute opacity-40 justify-start text-white text-6xl font-semibold font-['Inter'] leading-8">
        G-STITCHES
      </div>
      <div className="left-[926px] top-[3126px] absolute opacity-40 justify-start text-white text-6xl font-semibold font-['Inter'] leading-8">
        G-STITCHES
      </div>
      <div className="left-[37px] top-[2934px] absolute opacity-70 justify-start text-white text-2xl font-semibold font-['Inter'] leading-8">
        2025 G-STITCHES all right reserved
      </div>
    </div>
  );
}