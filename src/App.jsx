import React from "react"

import Header from "./components/Header"
import Balance from "./components/Balance"
import { Separator } from "@components/ui/separator"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { 
  CustomCard, 
  CustomCardAction, 
  CustomCardDescription, 
  CustomCardTitle, 
  CustomCardTop
} from "./components/CustomCard"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { ThemeContext, ThemeProvider } from "./components/ThemeProvider"
import { useContext } from "react"
import { MapPinned, ChevronRight, Smartphone } from "lucide-react"
import { AccentCard, AccentCardIcon, AccentCardTitle, AccentCardDescription } from "./components/AccentCard"


function ThemeWrapper ( { children } ) {
  const { theme } = useContext(ThemeContext);
  return (
    <div className={theme == "dark" ? "dark" : ""} >
        { children }
    </div>
  );
}

function App() {

  

  return (
    <>
      <ThemeProvider>
        <ThemeWrapper >
          <div className="bg-background text-foreground min-h-screen">
            <div className="bg-[hsl(var(--border))] mb-4 rounded-b-3xl" style={{borderRadius: "0, 0, 30px, 30px"}}> 
              <div className="container mx-auto">
                <Header />
                <div >
                  <Separator className="" />
                </div>
                <Balance />
              </div>
            </div>
            <div className="container mx-auto px-4">
              <CustomCard>
                <CustomCardTop Icon={MapPinned}>
                  <CardTitle className=" pb-2  tracking-tight first:mt-0 ">
                    Локации
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Управление локациями
                  </CardDescription>
                </CustomCardTop>
                <CustomCardAction>
                  <ChevronRight />
                </CustomCardAction>
              </CustomCard>

              <CustomCard>
                <CustomCardTop Icon={ Smartphone }>
                  <CardTitle className=" pb-2  tracking-tight first:mt-0 ">
                    Лимит устройств
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Управление количеством устройств
                  </CardDescription>
                </CustomCardTop>
                <CustomCardAction>
                  <ChevronRight />
                </CustomCardAction>
              </CustomCard>

              <AccentCard >
                <AccentCardIcon Icon={MapPinned} />
                <AccentCardTitle>Установить и настроить</AccentCardTitle>
                <AccentCardDescription>
                  <span style={{
                    "color": "hsla(var(--foreground) / 60%) !important",

                  }}> Настройте доступ на вашем устройстве быстрее чем за минуту </span>
                </AccentCardDescription>
                <Button style = {{
                    "backgroundColor": "rgba(74, 222, 128, 1.0)",
                }}><span className="text-white">Начать установку</span></Button>
              </AccentCard>
            </div>
          </div>
        </ThemeWrapper>
      </ThemeProvider>  
    </>
  )
}

export default App
