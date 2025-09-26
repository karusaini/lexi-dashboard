export interface StateData {
  state: string;
  commissions: string[];
}

export interface CaseData {
  case_number: string;
  case_stage: string;
  filing_date: string;
  complainant: string;
  complainant_advocate: string;
  respondent: string;
  respondent_advocate: string;
  industry: string;
  judge: string;
  state: string;
  commission: string;
  document_link: string;
  daily_order: boolean;
}
