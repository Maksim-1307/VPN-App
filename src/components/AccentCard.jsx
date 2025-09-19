import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import React from "react";

export function AccentCardIcon( { Icon } ) {
    // const Icon = React.Children.only(children);
    return (
        <div className={"rounded-md"} style={{
            "backgroundColor": "rgba(74, 222, 128, 0.2)",
            "padding": "10px"
        }}>
            <Icon style = {{
                // "color": "rgba(74, 222, 128, 1.0)",
                "width": "30px",
                "height": "30px"
            }} />
        </div>
    );
}

export function AccentCardTitle ({ children }) {
    return (
        <CardTitle>
            { children }
        </CardTitle>
    );
}

export function AccentCardDescription( {children} ) {
    return(
        <CardDescription style={{
            "textAlign": "center"
        }}>
            { children }
        </CardDescription>
    );
}

export function AccentCard ( {children} ) {
    return (
        <Card className="w-full max-w-sm p-5 mb-5 flex flex-col items-center gap-y-15 " style={
            {
                "backgroundColor": "rgba(74, 222, 128, 0.2)", 
                "borderColor": "rgba(74, 222, 128, 1.0)",
                "gap": "10px"
            }}>
            { children }
        </Card>
    );
}

