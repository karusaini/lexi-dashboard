import { useState } from "react";
import { CaseData } from "../types";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "./ui/dialog";
import { Button } from "./ui/button";

export default function CaseCard({ data }: { data: CaseData }) {
  const [open, setOpen] = useState(false);

  // Function to get badge color based on case stage
  const getStageColor = (stage: string) => {
    switch (stage.toLowerCase()) {
      case "hearing":
        return "bg-yellow-100 text-yellow-800";
      case "disposed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Card className="bg-white shadow-md hover:shadow-2xl transition-shadow rounded-2xl px-8 sm:px-6">
      <CardHeader className="pb-2 flex flex-col md:flex-row md:justify-between md:items-center">
        <CardTitle className="text-base md:text-lg font-semibold text-gray-900 truncate">
          Case {data.case_number}
        </CardTitle>

        {/* Badges */}
        <div className="flex gap-2 mt-2 md:mt-0">
          <span
            className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStageColor(
              data.case_stage
            )}`}
          >
            {data.case_stage}
          </span>
          {data.daily_order && (
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              Daily Order
            </span>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-2 text-gray-700 text-sm md:text-base p-2 sm:p-8">
        <div className="flex flex-col md:flex-row md:justify-between">
          <span className="font-medium">Filed on:</span>
          <span>{new Date(data.filing_date).toLocaleDateString()}</span>
        </div>

        <div className="flex flex-col md:flex-row md:justify-between">
          <span className="font-medium">Complainant:</span>
          <span>
            {data.complainant} (Adv. {data.complainant_advocate})
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:justify-between">
          <span className="font-medium">Respondent:</span>
          <span>
            {data.respondent} (Adv. {data.respondent_advocate})
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:justify-between">
          <span className="font-medium">Industry:</span>
          <span>{data.industry}</span>
        </div>

        <div className="flex flex-col md:flex-row md:justify-between">
          <span className="font-medium">Judge:</span>
          <span>{data.judge}</span>
        </div>

        {/* View Document */}
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              variant="link"
              className="text-blue-600 hover:text-blue-700 p-0 mt-2 cursor-pointer"
            >
              View Document
            </Button>
          </DialogTrigger>

          <DialogContent className="max-w-full md:max-w-3xl rounded-2xl">
            <DialogHeader>
              <DialogTitle className="text-base md:text-lg">
                Case {data.case_number} Document
              </DialogTitle>
            </DialogHeader>

            <div className="mt-4 text-sm md:text-base text-gray-700 space-y-4 max-h-[60vh] overflow-y-auto  ">
              <p>
                <strong>Case Number:</strong> {data.case_number}
              </p>
              <p>
                <strong>Filing Date:</strong> {data.filing_date}
              </p>
              <p>
                <strong>Complainant:</strong> {data.complainant}
              </p>
              <p>
                <strong>Complainant Advocate:</strong>{" "}
                {data.complainant_advocate}
              </p>
              <p>
                <strong>Respondent:</strong> {data.respondent}
              </p>
              <p>
                <strong>Respondent Advocate:</strong> {data.respondent_advocate}
              </p>
              <p>
                <strong>Industry:</strong> {data.industry}
              </p>
              <p>
                <strong>Judge:</strong> {data.judge}
              </p>
              <p>
                <strong>Document Details:</strong> Lorem ipsum dolor sit amet,
                consectetur adipiscing elit.
              </p>
            </div>

            <DialogClose asChild>
              <Button className="mt-4 w-full md:w-auto cursor-pointer">
                Close
              </Button>
            </DialogClose>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
