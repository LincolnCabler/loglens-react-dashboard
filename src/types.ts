export type Severity = 'info' | 'warning' | 'error';

export type FindingStatus = 'pending' | 'approved' | 'dismissed';

export type LogEvent = {
  id: string;
  timestamp: string;
  source: string;
  severity: Severity;
  message: string;
};

export type Finding = {
  id: string;
  eventIds: string[];
  summary: string;
  status: FindingStatus;
  createdAt: string;
};
