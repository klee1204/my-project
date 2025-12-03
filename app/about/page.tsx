import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Bookmark } from "lucide-react";
import React from "react";

function page() {
  return (
    <>
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Title</CardTitle>
          <CardAction className="flex gap-1">
            <Button variant={"outline"}>Sign up</Button>
            <Button variant="outline" size="icon" aria-label="Submit">
              <Bookmark />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p>Description</p>
        </CardContent>
      </Card>
    </>
  );
}

export default page;
