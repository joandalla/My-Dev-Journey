import React, { useState } from 'react';
import { useApi } from '../hooks/useApi';

function ApiPlayground() {
  const {
    method,
    url,
    body,
    headers,
    response,
    status,
    statusText,
    isLoading,
    error,
    history,
    setMethod,
    setUrl,
    setBody,
    addHeader,
    removeHeader,
    updateHeader,
    sendRequest,
    loadFromHistory,
    clearHistory,
  } = useApi();

  const [activeTab, setActiveTab] = useState('response'); // 'response' oder 'history'

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
        API Playground
      </h1>

      {/* Request-Konfiguration */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow space-y-4">
        <div className="flex gap-4">
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="w-32 px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="PATCH">PATCH</option>
            <option value="DELETE">DELETE</option>
          </select>

          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://api.example.com/endpoint"
            className="flex-1 px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          />

          <button
            onClick={sendRequest}
            disabled={isLoading || !url}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {isLoading ? 'Sende...' : 'Senden'}
          </button>
        </div>

        {/* Headers */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
            Headers
          </h3>
          {headers.map((header, index) => (
            <div key={index} className="flex gap-3">
              <input
                type="text"
                value={header.key}
                onChange={(e) => updateHeader(index, 'key', e.target.value)}
                placeholder="Key"
                className="flex-1 px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
              <input
                type="text"
                value={header.value}
                onChange={(e) => updateHeader(index, 'value', e.target.value)}
                placeholder="Value"
                className="flex-1 px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
              <button
                onClick={() => removeHeader(index)}
                className="px-3 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg"
              >
                ✕
              </button>
            </div>
          ))}
          <button
            onClick={addHeader}
            className="text-blue-600 hover:underline text-sm"
          >
            + Header hinzufügen
          </button>
        </div>

        {/* Body (für POST/PUT/PATCH) */}
        {(method === 'POST' || method === 'PUT' || method === 'PATCH') && (
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
              Request Body
            </h3>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows="6"
              className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white font-mono text-sm"
              placeholder='{"key": "value"}'
            />
          </div>
        )}
      </div>

      {/* Tabs: Response / History */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
        <div className="border-b dark:border-gray-700 flex">
          <button
            onClick={() => setActiveTab('response')}
            className={`px-4 py-2 font-medium ${
              activeTab === 'response'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Response
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-4 py-2 font-medium ${
              activeTab === 'history'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            History ({history.length})
          </button>
        </div>

        <div className="p-4">
          {activeTab === 'response' ? (
            <div className="space-y-4">
              {error && (
                <div className="p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg">
                  ❌ {error}
                </div>
              )}

              {status && (
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">Status:</span>
                  <span
                    className={`px-2 py-1 rounded text-sm ${
                      status >= 200 && status < 300
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {status} {statusText}
                  </span>
                </div>
              )}

              {response && (
                <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                  {JSON.stringify(response, null, 2)}
                </pre>
              )}

              {!response && !error && (
                <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                  Noch keine Anfrage gesendet.
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-2">
              {history.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                  Noch keine Einträge im Verlauf.
                </p>
              ) : (
                <>
                  {history.map((entry) => (
                    <div
                      key={entry.id}
                      onClick={() => loadFromHistory(entry)}
                      className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`px-2 py-1 text-xs font-bold rounded ${
                            entry.method === 'GET'
                              ? 'bg-green-100 text-green-700'
                              : entry.method === 'POST'
                              ? 'bg-blue-100 text-blue-700'
                              : entry.method === 'PUT'
                              ? 'bg-yellow-100 text-yellow-700'
                              : entry.method === 'DELETE'
                              ? 'bg-red-100 text-red-700'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {entry.method}
                        </span>
                        <span className="flex-1 text-sm truncate">
                          {entry.url}
                        </span>
                        <span className="text-xs text-gray-500">
                          {new Date(entry.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                    </div>
                  ))}
                  <button
                    onClick={clearHistory}
                    className="mt-4 text-sm text-red-600 hover:underline"
                  >
                    Verlauf löschen
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ApiPlayground;