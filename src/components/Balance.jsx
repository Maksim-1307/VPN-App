import * as React from "react"
import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator";
import { CreditCard, CircleUserIcon, SquareUserIcon } from "lucide-react"

//credit-card

function Balance() {

    return (
    <>
        <div className="px-7 pb-7 flex flex-col gap-y-6">
            <div className="flex flex-col gap-y-2">
                <div className="mt-8 text-muted-foreground">
                    Ваш баланс
                </div>
                <div className="scroll-m-20 text-5xl font-extrabold text-primary">
                    112,96 ₽
                </div>
                <div className="text-muted-foreground">
                    Активно до 1 октября 2025 г.
                </div>
            </div>
            <div className="flex gap-x-3">
                <Button>
                    <CreditCard />Пополнить
                </Button>
                <Button variant="outline">
                    <SquareUserIcon className="text-primary"/>
                    <span className="text-primary"> Пригласить </span>
                </Button>
            </div>
        </div>
    </>
    )
}

export default Balance
