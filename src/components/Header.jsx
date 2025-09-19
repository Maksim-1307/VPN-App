import * as React from "react"
import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator";
import { MoonIcon, Sun } from "lucide-react"
import { useContext } from "react";
import { ThemeContext } from "./ThemeProvider";

function Header() {

    const { theme, toggleTheme } = useContext(ThemeContext);

    function ActiveDecorator() {
        return (
            <>
                <div className="p-1 bg-green-300 rounded-full animate-pulse">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                </div>
            </>
        );
    }

  return (
    <>
        <div className="header flex justify-between py-3.5 px-4 w-full items-center">
            <div className="header__left">
                <h1 className="text-lg font-semibold">some-vpn</h1>
            </div>
            <div className="header_right flex gap-x-2">
                <Button className="bg-green-400 hover:bg-green-400">
                    <ActiveDecorator></ActiveDecorator>
                    <span className="text-white">Активно</span>
                </Button>
                <Button 
                    variant="" 
                    className= { theme == "dark" ? "w-10 text-white shadow-[0_0_20px_8px_rgba(8,179,234,0.3)]" : "w-10 text-white shadow-[0_0_20px_8px_rgba(234,179,8,0.3)]"}
                    onClick={toggleTheme}
                >
                    { theme == "dark" ? <MoonIcon className="text-blue-600" /> : <Sun className="text-yellow-300" /> }
                    
                </Button>
            </div>            
        </div>
    </>
  )
}

export default Header
