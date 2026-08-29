import React from 'react';
import IncidentList from '../components/incident/IncidentList';
import IncidentReportView from '../components/incident/IncidentReportView';
import { useVigil } from '../context/VigilContext';

export default function IncidentsPage() {
  const { incidents, activeIncidentReport, setActiveIncidentReport } = useVigil();

  return (
    <div className="space-y-6 pb-12">
      {activeIncidentReport ? (
        <IncidentReportView
          incident={activeIncidentReport}
          onBack={() => setActiveIncidentReport(null)}
        />
      ) : (
        <IncidentList
          onSelectIncident={(inc) => setActiveIncidentReport(inc)}
        />
      )}
    </div>
  );
}
