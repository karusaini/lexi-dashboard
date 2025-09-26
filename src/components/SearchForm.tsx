"use client";

import { useState } from "react";
import statesData from "../data/states.json";
import casesData from "../data/cases.json";
import { StateData, CaseData } from "../types";
import ResultsList from "@/components/ResultList";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";

export default function SearchForm() {
  const [selectedState, setSelectedState] = useState("");
  const [selectedCommission, setSelectedCommission] = useState("");
  const [searchType, setSearchType] = useState("case_number");
  const [searchValue, setSearchValue] = useState("");
  const [results, setResults] = useState<CaseData[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const commissions =
    statesData.find((s: StateData) => s.state === selectedState)?.commissions ||
    [];

  // Dynamic placeholder based on selected search type
  const getPlaceholder = () => {
    switch (searchType) {
      case "case_number":
        return "Enter Case Number e.g., 123/2025";
      case "complainant":
        return "Enter Complainant Name e.g., John Doe";
      case "respondent":
        return "Enter Respondent Name e.g., XYZ Ltd.";
      case "complainant_advocate":
        return "Enter Complainant Advocate e.g., Adv. Reddy";
      case "respondent_advocate":
        return "Enter Respondent Advocate e.g., Adv. Mehta";
      case "industry":
        return "Enter Industry Type e.g., Telecom";
      case "judge":
        return "Enter Judge Name e.g., Justice Sharma";
      default:
        return "Enter search value";
    }
  };

  // Example note below input
  const getExampleNote = () => {
    switch (searchType) {
      case "case_number":
        return "Example Case Numbers in mock data: 123/2025, 124/2025";
      case "complainant":
        return "Example Complainants in mock data: John Doe, Jane Smith";
      case "respondent":
        return "Example Respondents in mock data: XYZ Ltd., ABC Pvt Ltd";
      case "complainant_advocate":
        return "Example Advocates in mock data: Adv. Reddy, Adv. Sharma";
      case "respondent_advocate":
        return "Example Advocates in mock data: Adv. Mehta, Adv. Kapoor";
      case "industry":
        return "Example Industries in mock data: Telecom, Banking";
      case "judge":
        return "Example Judges in mock data: Justice Sharma, Justice Verma";
      default:
        return "";
    }
  };

  const handleSearch = () => {
    const newErrors: string[] = [];
    if (!selectedState) newErrors.push("Please select a State.");
    if (!selectedCommission) newErrors.push("Please select a Commission.");
    if (!searchValue.trim()) newErrors.push("Please enter a Search Value.");
    setErrors(newErrors);
    if (newErrors.length > 0) return;

    setLoading(true);

    setTimeout(() => {
      let filtered = casesData as CaseData[];

      if (selectedState)
        filtered = filtered.filter((c) => c.state === selectedState);
      if (selectedCommission)
        filtered = filtered.filter((c) => c.commission === selectedCommission);

      filtered = filtered.filter((c) => c.daily_order === true);

      const term = searchValue.toLowerCase();
      switch (searchType) {
        case "case_number":
          filtered = filtered.filter((c) =>
            c.case_number.toLowerCase().includes(term)
          );
          break;
        case "complainant":
          filtered = filtered.filter((c) =>
            c.complainant.toLowerCase().includes(term)
          );
          break;
        case "respondent":
          filtered = filtered.filter((c) =>
            c.respondent.toLowerCase().includes(term)
          );
          break;
        case "complainant_advocate":
          filtered = filtered.filter((c) =>
            c.complainant_advocate.toLowerCase().includes(term)
          );
          break;
        case "respondent_advocate":
          filtered = filtered.filter((c) =>
            c.respondent_advocate.toLowerCase().includes(term)
          );
          break;
        case "industry":
          filtered = filtered.filter((c) =>
            c.industry.toLowerCase().includes(term)
          );
          break;
        case "judge":
          filtered = filtered.filter((c) =>
            c.judge.toLowerCase().includes(term)
          );
          break;
        default:
          break;
      }

      setResults(filtered);
      setLoading(false);
    }, 500); // simulate loading
  };
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };
  return (
    <div className="space-y-8">
      <Card className="bg-white  rounded-2xl">
        <CardContent className="p-4 md:p-8 space-y-6">
          {errors.length > 0 && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 space-y-1">
              {errors.map((err, idx) => (
                <div key={idx}>• {err}</div>
              ))}
            </div>
          )}

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Select onValueChange={setSelectedState}>
              <SelectTrigger className="h-12 rounded-lg border-gray-300 w-full cursor-pointer">
                <SelectValue placeholder="Select State" />
              </SelectTrigger>
              <SelectContent>
                {statesData.map((s: StateData) => (
                  <SelectItem key={s.state} value={s.state}>
                    {s.state}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select onValueChange={setSelectedCommission}>
              <SelectTrigger className="h-12 rounded-lg border-gray-300 w-full cursor-pointer">
                <SelectValue placeholder="Select Commission" />
              </SelectTrigger>
              <SelectContent>
                {commissions.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex flex-col">
              <Input
                placeholder={getPlaceholder()}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="h-12 rounded-2xl border-gray-300 w-full focus:ring-2 focus:ring-blue-400"
              />
              <p className="text-gray-500 text-xs mt-1">{getExampleNote()}</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="overflow-x-auto">
            <Tabs defaultValue="case_number" onValueChange={setSearchType}>
              <TabsList className="grid grid-cols-7 md:grid-cols-7 w-max md:w-full min-w-[600px] md:min-w-0">
                <TabsTrigger className="cursor-pointer" value="case_number">
                  Case Number
                </TabsTrigger>
                <TabsTrigger className="cursor-pointer" value="complainant">
                  Complainant
                </TabsTrigger>
                <TabsTrigger className="cursor-pointer" value="respondent">
                  Respondent
                </TabsTrigger>
                <TabsTrigger
                  className="cursor-pointer"
                  value="complainant_advocate"
                >
                  C. Advocate
                </TabsTrigger>
                <TabsTrigger
                  className="cursor-pointer"
                  value="respondent_advocate"
                >
                  R. Advocate
                </TabsTrigger>
                <TabsTrigger className="cursor-pointer" value="industry">
                  Industry
                </TabsTrigger>
                <TabsTrigger className="cursor-pointer" value="judge">
                  Judge
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Search Button */}
          <Button
            onClick={handleSearch}
            disabled={loading}
            className="h-12 px-6 w-full md:w-auto bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white rounded-2xl transition-all duration-200 cursor-pointer"
          >
            {loading ? "Searching..." : "Search Cases"}
          </Button>
        </CardContent>
      </Card>

      {/* Results */}
      <ResultsList results={results} />
    </div>
  );
}
