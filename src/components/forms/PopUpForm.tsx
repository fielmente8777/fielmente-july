"use client";

import useClickOutside from '@/hooks/useClickOutside';
import { countries } from "@/utils/countryCode";
import { OutlineCallIcon, OutlineDrpopdown, OutlineMail, OutlineMessageIcon, OutlineUserIcon, WhatsAppIcon } from "@/utils/icons";
import { nameError, phoneError } from "@/lib/leadGuard";
import { submitLead } from "@/lib/submitLead";
import { useOnVisitorCountry } from "@/hooks/useVisitorCountry";
import FormShield from "./FormShield";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { contacts } from "../../../contact";

const PopUpForm = () => {
    const [userName, setUserName] = useState("");
    const [userEmail, setUserEmail] = useState("");
    const [userMessage, setUserMessage] = useState("");
    const [userPhone, setUserPhone] = useState("");
    const [countryCode, setCountryCode] = useState("+91"); // Until the visitor's country is known
    const pickedCode = useRef(false);
    const visitorCountry = useOnVisitorCountry(({ code }) => {
        if (!pickedCode.current) setCountryCode(code);
    });
    const [formRes, setFormRes] = useState(false);
    const [emailErrorMessage, setEmailErrorMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    // When the popup form appeared: bots send forms within a few seconds (checked by /api/lead).
    const startedAt = useRef(0);
    useEffect(() => {
        startedAt.current = Date.now();
    }, []);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Indian numbers are 10 digits; other countries vary (e.g. UAE mobiles are 9), so allow 7-15.
    const minDigits = countryCode === "+91" ? 10 : 7;
    const maxDigits = countryCode === "+91" ? 10 : 15;

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(/\D/g, ""); // Remove non-numeric characters
        if (value.length <= maxDigits) {
            setUserPhone(value);
            setErrorMessage(value.length < minDigits ? "Please enter a valid number" : "");
        }
    };

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setUserEmail(value);
        setEmailErrorMessage(
            !emailRegex.test(value) ? "Please enter a valid email address" : ""
        );
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (userPhone.length < minDigits || userPhone.length > maxDigits) {
            setErrorMessage(countryCode === "+91" ? "Phone number must be exactly 10 digits." : "Please enter a valid number");
            return;
        }

        if (!emailRegex.test(userEmail)) {
            setEmailErrorMessage("Please enter a valid email address.");
            return;
        }

        const problem = nameError(userName) || phoneError(countryCode, userPhone);
        if (problem) {
            setErrorMessage(problem);
            return;
        }

        const form = e.currentTarget;
        setFormRes(true);
        try {
            // Goes through /api/lead, which drops bot submissions before they reach the CRM.
            const result = await submitLead({
                form,
                startedAt: startedAt.current,
                name: userName,
                email: userEmail,
                countryCode,
                phone: userPhone,
                description: userMessage,
            });

            if (result.ok) {
                window.oaiq?.("measure", "lead_created", { type: "customer_action" });
                setUserName("");
                setUserEmail("");
                setUserMessage("");
                setUserPhone("");
                setCountryCode(visitorCountry?.code ?? "+91"); // Reset country code
                window.open("/thank-you/", "_blank");
            } else {
                alert(result.message || "Something went wrong!");
            }
        } catch (error) {
            console.log(error);
            alert("Something went wrong. Please try again.");
        } finally {
            setFormRes(false);
        }
    };

    const [isOpen, setIsOpen] = useState(false);
    const codeRef = React.useRef(null);

    useClickOutside(codeRef, () => {
        if (isOpen) {
            setIsOpen(false);
        }
    });

    const formData = [
        {
            tag: "input",
            icon: <OutlineUserIcon />,
            type: "text",
            name: "name",
            placeholder: "Your Name*",
            required: true,
            value: userName,
            onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                setUserName(e.target.value);
            },
        },
        {
            tag: "div", // Use div to wrap select and input for phone number
            icon: <OutlineCallIcon />,
            name: "phone",
            placeholder: "Your Phone*",
            required: true,
            content: (
                <div className="flex gap-px text-base">
                    {/* <select
                        id="countryCode"
                        name="countryCode"
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="w-auto bg-transparent rounded-lg text-[#333333] focus:outline-none"
                        style={{ inlineSize: `${countryCode.length + 2}ch` }}
                        aria-label="Country Code"
                    >
                        {countries.map((country, index) => (
                            <option
                                key={index}
                                value={country.code}
                                className="text-black bg-gray-100"
                            >
                                {`${country.code}`}
                            </option>
                        ))}
                    </select> */}
                    {/* dropdown for country code */}
                    <div className="">
                        <div
                            ref={codeRef}
                            className="relative  border-white bg-transparent h-auto"
                        >
                            <button
                                onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    setIsOpen(!isOpen);
                                }}
                                className="w-max pr-2 h-full flex items-center justify-between gap-2"
                            >
                                <span className="text-start text-primary2 md:text-lg">
                                    {countryCode}
                                </span>
                                <span className="sr-only">
                                    Country Code
                                </span>
                                <OutlineDrpopdown
                                    className={` text-orange-primary transition-transform ${isOpen ? "rotate-180" : ""
                                        }`}
                                />
                            </button>
                            <div
                                className={`absolute  top-full left-0 right-0 shadow-lg z-10 overflow-hidden transition-all duration-300 ease-in-out ${isOpen
                                    ? "max-h-40 opacity-100 pointer-events-auto w-28 overflow-y-auto hide-scrollbar rounded"
                                    : "max-h-0 opacity-0 pointer-events-none"
                                    }`}
                            >
                                {countries.map((country) => (
                                    <button
                                        key={country.name}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            pickedCode.current = true;
                                            setCountryCode(country.code);
                                            setIsOpen(false); // Close after selection
                                        }}
                                        className={`w-full px-1 bg-white text-nowrap py-2 border-b border-clr6 text-left  uppercase text-sm font-medium hover:text-clr2 hover:border-clr2 transition-colors duration-300 ease-in-out ${countryCode === country.code
                                            ? "text-clr2 border-clr2 bg-blue-800"
                                            : ""
                                            }`}
                                    >
                                        {country.name} ({country.code})
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        max={"9999999999"}
                        placeholder="Your Phone Number*"
                        aria-label="Phone number"
                        value={userPhone}
                        onChange={handlePhoneChange}
                        className="w-full bg-transparent rounded-md placeholder:text-black-primary text-black no-spinner focus:outline-none"
                    />
                </div>
            ),
        },
        {
            tag: "input",
            icon: <OutlineMail />,
            type: "email",
            name: "email",
            placeholder: "Your Email Id*",
            required: true,
            value: userEmail,
            onChange: handleEmailChange,
        },
        {
            tag: "textarea",
            icon: <OutlineMessageIcon />,
            type: "text",
            name: "",
            placeholder: "Your Message*",
            required: true,
            value: userMessage,
            onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => {
                setUserMessage(e.target.value);
            },
        },
    ];

    const whatsappNo = contacts.whatsapp.replace(/\D/g, "");

    return (
        <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 max-md:px-4 p-6 text-base w-full"
        >
            <FormShield />
            <div className="flex flex-col gap-px items-center justify-center">
                <h2 className="text-xl lg:text-[1.8rem]/[2.5rem] font-normal text-primary">
                    CONTACT US
                </h2>
                <p className="text-light md:text-lg poppins">
                    Our Team is Just a Message Away!
                </p>
            </div>

            {formData.map((data, index) => (
                <div key={index} className="flex flex-col gap-1">
                    <div className="flex  gap-2 text-light p-3 bg-white box-shadow rounded-xl">
                        <label
                            htmlFor={data.name}
                            className={`${data.tag === "textarea" && "mt-1"}`}
                        >
                            {data.icon}
                        </label>
                        {data.tag === "div"
                            ? data.content
                            : React.createElement(data.tag, {
                                id: data.name,
                                type: data.type,
                                name: data.name,
                                value: data.value,
                                onChange: data.onChange,
                                placeholder: data.placeholder,
                                "aria-label": String(data.placeholder ?? "").replace(/\*$/, ""),
                                required: data.required,
                                autoComplete: "off",
                                spellCheck: "false",
                                rows: data.tag === "textarea" ? 3 : undefined,
                                className:
                                    "w-full bg-transparent no-spinner resize-none focus:outline-none rounded-md valid:outline-blue-primary invalid:outline-Saffron-primary",
                            })}
                    </div>
                    {data.name === "phone" && errorMessage && (
                        <p className="text-sm text-red-500 mt-2">{errorMessage}</p>
                    )}
                    {data.name === "email" && emailErrorMessage && (
                        <p className="text-sm text-red-500 mt-2">{emailErrorMessage}</p>
                    )}
                </div>
            ))}

            <button className="w-full text-center bg-secondary text-white justify-center border-secondary text-md px-8 py-3 md:text-lg font-semibold rounded-md hover:bg-white hover:text-secondary duration-300 active:scale-75 hover:scale-105 border border-blue-primary">
                {formRes ? "Loading...." : "Get a Consultation"}
            </button>

            <Link target="_blank" href={`https://wa.me/${whatsappNo}`} className="text-primary2 flex items-center justify-center gap-1 text-md font-semibold px-8 py-2 duration-300 active:scale-75 hover:scale-105 group">
                <span className="mr-2">
                    <WhatsAppIcon />
                </span>
                <span className="underline group-hover:no-underline">
                    WhatsApp Now
                </span>
            </Link>
        </form>
    );
}

export default PopUpForm;