import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import React from "react";

export function CustomCardTitle ( {children} ) {
    return(
        <CardTitle className="mb-2 first:mt-0 ">
            { children }
        </CardTitle>
    );
}

export function CustomCardDescription ( { children } ) {
    return (
        <CardDescription className="text-muted-foreground">
            { children }
        </CardDescription>
    );
}

export function CustomCardAction ( { children } ) {
    const Icon = React.Children.only(children);
    return (
        <button>
            { Icon }
        </button>
    );
}

export function CustomCardTop ( { Icon = null, children } ) {
    return (
        <div className="flex items-center gap-5">
            { Icon ? 
            (
                <div className="bg-[hsl(var(--border))] p-3 rounded-md">
                    <Icon size={25} />
                </div>
            ) : null
            }
            <div>
                { children }
            </div>
        </div>
    );
}

export function CustomCard ( {children} ) {
    return (
        <Card className="w-full max-w-sm p-4 mb-5 flex items-center justify-between">
            { children }
        </Card>
    );
}



/*

<div className="flex items-center gap-5">
    <div className="bg-[hsl(var(--border))] p-3 rounded-md">
    <MapPinned size={25} />
    </div>
    <div>
    <CardTitle className=" pb-2  tracking-tight first:mt-0 ">
        Локации
    </CardTitle>
    <CardDescription className="text-muted-foreground">
        Управление локациями
    </CardDescription>
    </div>
</div>

<button>
    <ChevronRight size={25} />
</button>

*/