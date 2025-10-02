import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Camera, Upload, MapPin, Calendar, Send, User, Clock } from 'lucide-react';
import { generateDemoData } from '../utils/demoData';

const Reporting: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('submit');
  const [reportForm, setReportForm] = useState({
    type: '',
    location: '',
    severity: '',
    description: '',
    responderName: '',
    contact: ''
  });
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [submittedReports, setSubmittedReports] = useState(generateDemoData.reports());
  const [infrastructureStatus, setInfrastructureStatus] = useState([
    { name: 'Highway 101 Bridge', status: 'Operational', lastCheck: '2 hours ago' },
    { name: 'Main Street Pump Station', status: 'Under Repair', lastCheck: '30 minutes ago' },
    { name: 'Emergency Shelter #3', status: 'Operational', lastCheck: '1 hour ago' },
    { name: 'Communication Tower A', status: 'Offline', lastCheck: '3 hours ago' },
    { name: 'Water Treatment Plant', status: 'Limited Capacity', lastCheck: '45 minutes ago' },
    { name: 'Emergency Generator Hub', status: 'Operational', lastCheck: '1 hour ago' },
  ]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setReportForm({
      ...reportForm,
      [e.target.name]: e.target.value
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setUploadedFiles([...uploadedFiles, ...Array.from(e.target.files)]);
    }
  };

  const handleSubmitReport = (e: React.FormEvent) => {
    e.preventDefault();
    const newReport = {
      type: reportForm.type,
      location: reportForm.location,
      severity: reportForm.severity,
      status: 'Pending',
      reporter: reportForm.responderName,
      timestamp: 'Just now',
      description: reportForm.description
    };
    setSubmittedReports([newReport, ...submittedReports]);
    setReportForm({
      type: '',
      location: '',
      severity: '',
      description: '',
      responderName: '',
      contact: ''
    });
    setUploadedFiles([]);
  };

  const handleQuickAction = (actionType: string) => {
    switch (actionType) {
      case 'Emergency Alert':
        navigate('/monitoring');
        break;
      case 'Resource Request':
        navigate('/resources');
        break;
      case 'Status Update':
        setActiveTab('infrastructure');
        break;
      case 'Evacuation Report':
        navigate('/map');
        break;
    }
  };

  const handleUpdateInfrastructure = (infraName: string) => {
    const statuses = ['Operational', 'Under Repair', 'Limited Capacity', 'Offline'];
    const currentIndex = statuses.indexOf(
      infrastructureStatus.find(infra => infra.name === infraName)?.status || 'Operational'
    );
    const nextStatus = statuses[(currentIndex + 1) % statuses.length];
    
    setInfrastructureStatus(prev => prev.map(infra => 
      infra.name === infraName 
        ? { ...infra, status: nextStatus, lastCheck: 'Just now' }
        : infra
    ));
  };

  const tabs = [
    { id: 'submit', name: 'Submit Report', icon: FileText },
    { id: 'history', name: 'Report History', icon: Calendar },
    { id: 'infrastructure', name: 'Infrastructure Status', icon: MapPin },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Field Reporting</h1>
        <p className="mt-2 text-gray-600">Submit observations, upload media, and track infrastructure status</p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'submit' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Report Form */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Submit Field Report</h3>
            
            <form onSubmit={handleSubmitReport} className="space-y-6">
              {/* Reporter Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Responder Name</label>
                  <input
                    type="text"
                    name="responderName"
                    value={reportForm.responderName}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Contact</label>
                  <input
                    type="text"
                    name="contact"
                    value={reportForm.contact}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              {/* Incident Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Report Type</label>
                  <select
                    name="type"
                    value={reportForm.type}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select type</option>
                    <option value="flood-damage">Flood Damage</option>
                    <option value="infrastructure">Infrastructure Issue</option>
                    <option value="evacuation">Evacuation Update</option>
                    <option value="resource-need">Resource Need</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Severity</label>
                  <select
                    name="severity"
                    value={reportForm.severity}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select severity</option>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <input
                  type="text"
                  name="location"
                  value={reportForm.location}
                  onChange={handleInputChange}
                  placeholder="Address, coordinates, or description"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  name="description"
                  value={reportForm.description}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder="Detailed description of the situation, observations, and any immediate actions taken..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              {/* File Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Attachments</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                  <div className="text-center">
                    <Camera className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="mt-4">
                      <label className="cursor-pointer">
                        <span className="mt-2 block text-sm font-medium text-gray-900">
                          Upload photos or videos
                        </span>
                        <input
                          type="file"
                          multiple
                          accept="image/*,video/*"
                          onChange={handleFileUpload}
                          className="sr-only"
                        />
                        <span className="mt-1 block text-xs text-gray-500">
                          PNG, JPG, MP4 up to 10MB each
                        </span>
                      </label>
                    </div>
                  </div>
                </div>
                
                {uploadedFiles.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {uploadedFiles.map((file, index) => (
                      <div key={index} className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg">
                        <Upload className="h-5 w-5 text-gray-400" />
                        <span className="text-sm text-gray-700">{file.name}</span>
                        <button
                          type="button"
                          onClick={() => setUploadedFiles(uploadedFiles.filter((_, i) => i !== index))}
                          className="text-red-500 hover:text-red-700"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center space-x-2 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                <Send className="h-5 w-5" />
                <span>Submit Report</span>
              </button>
            </form>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-1 gap-4">
                {[
                  { name: 'Emergency Alert', description: 'Send immediate alert', color: 'red', icon: FileText },
                  { name: 'Resource Request', description: 'Request additional resources', color: 'orange', icon: Upload },
                  { name: 'Status Update', description: 'Update situation status', color: 'blue', icon: Clock },
                  { name: 'Evacuation Report', description: 'Report evacuation progress', color: 'purple', icon: User },
                ].map((action, index) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={index}
                      onClick={() => handleQuickAction(action.name)}
                      className={`p-4 text-left border ${
                        action.color === 'red' ? 'border-red-200 hover:bg-red-50' :
                        action.color === 'orange' ? 'border-orange-200 hover:bg-orange-50' :
                        action.color === 'blue' ? 'border-blue-200 hover:bg-blue-50' :
                        'border-purple-200 hover:bg-purple-50'
                      } rounded-lg transition-colors duration-200`}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className={`h-6 w-6 ${
                          action.color === 'red' ? 'text-red-500' :
                          action.color === 'orange' ? 'text-orange-500' :
                          action.color === 'blue' ? 'text-blue-500' :
                          'text-purple-500'
                        }`} />
                        <div>
                          <div className="font-medium text-gray-900">{action.name}</div>
                          <div className="text-sm text-gray-500">{action.description}</div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Submissions</h3>
              <div className="space-y-3">
                {submittedReports.slice(0, 3).map((report: any, index: number) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-gray-900">{report.type}</span>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        report.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                        report.status === 'Reviewed' ? 'bg-green-100 text-green-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {report.status}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600">{report.location}</div>
                    <div className="text-xs text-gray-500 mt-1">{report.timestamp}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'history' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Report History</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {submittedReports.map((report: any, index: number) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-3 mb-2">
                        <span className="font-medium text-gray-900">{report.type}</span>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          report.severity === 'Critical' ? 'bg-red-100 text-red-800' :
                          report.severity === 'High' ? 'bg-orange-100 text-orange-800' :
                          report.severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {report.severity}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600 mb-1">{report.location}</div>
                      <div className="text-sm text-gray-700">{report.description}</div>
                      <div className="text-xs text-gray-500 mt-2">
                        Submitted by {report.reporter} • {report.timestamp}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        report.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                        report.status === 'Reviewed' ? 'bg-green-100 text-green-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {report.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'infrastructure' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Infrastructure Status Updates</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {infrastructureStatus.map((infra, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">{infra.name}</span>
                    <div className={`w-3 h-3 rounded-full ${
                      infra.status === 'Operational' ? 'bg-green-500' :
                      infra.status === 'Under Repair' || infra.status === 'Limited Capacity' ? 'bg-yellow-500' :
                      'bg-red-500'
                    }`}></div>
                  </div>
                  <div className="text-sm text-gray-600 mb-2">{infra.status}</div>
                  <div className="text-xs text-gray-500">Last checked: {infra.lastCheck}</div>
                  <button
                    onClick={() => handleUpdateInfrastructure(infra.name)}
                    className="w-full mt-3 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors duration-200 text-sm font-medium"
                  >
                    Update Status
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reporting;