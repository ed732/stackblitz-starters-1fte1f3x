"use client";

import React, { useState } from "react";
import { Plane, Plus, Search, MapPin, Calendar, Clock, Globe } from "lucide-react";

// Dummy Data
const INITIAL_FLIGHTS = [
  {
    id: "1",
    flightNumber: "UA 412",
    airline: "United Airlines",
    origin: "SFO",
    destination: "JFK",
    date: "2026-08-10",
    duration: "5h 20m",
    aircraft: "Boeing 787-9",
    seat: "12A",
  },
  {
    id: "2",
    flightNumber: "LH 455",
    airline: "Lufthansa",
    origin: "SFO",
    destination: "FRA",
    date: "2026-06-18",
    duration: "10h 45m",
    aircraft: "Airbus A350-900",
    seat: "24K",
  },
  {
    id: "3",
    flightNumber: "DL 1182",
    airline: "Delta Air Lines",
    origin: "LAX",
    destination: "SEA",
    date: "2026-03-02",
    duration: "2h 55m",
    aircraft: "Boeing 737 MAX 9",
    seat: "4F",
  },
];

export default function FlightLogApp() {
  const [flights, setFlights] = useState(INITIAL_FLIGHTS);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [newFlight, setNewFlight] = useState({
    flightNumber: "",
    airline: "",
    origin: "",
    destination: "",
    date: "",
    duration: "",
    aircraft: "",
    seat: "",
  });

  const filteredFlights = flights.filter(
    (f) =>
      f.flightNumber.toLowerCase().includes(search.toLowerCase()) ||
      f.origin.toLowerCase().includes(search.toLowerCase()) ||
      f.destination.toLowerCase().includes(search.toLowerCase()) ||
      f.airline.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddFlight = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFlight.flightNumber || !newFlight.origin || !newFlight.destination) return;
    
    setFlights([{ id: Date.now().toString(), ...newFlight }, ...flights]);
    setNewFlight({
      flightNumber: "",
      airline: "",
      origin: "",
      destination: "",
      date: "",
      duration: "",
      aircraft: "",
      seat: "",
    });
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans antialiased selection:bg-neutral-800">
      <div className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        
        {/* Header */}
        <header className="flex items-center justify-between pb-8 border-b border-neutral-800">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Logbook</h1>
            <p className="text-sm text-neutral-400 mt-0.5">Minimal personal flight history</p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-2 bg-neutral-100 hover:bg-white text-neutral-900 font-medium px-4 py-2 rounded-lg text-sm transition-colors"
          >
            <Plus className="w-4 h-4" /> Log Flight
          </button>
        </header>

        {/* Stats Summary */}
        <section className="grid grid-cols-3 gap-4 my-8">
          <div className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800/80">
            <span className="text-xs uppercase tracking-wider text-neutral-500 font-medium">Flights</span>
            <p className="text-2xl font-semibold mt-1">{flights.length}</p>
          </div>
          <div className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800/80">
            <span className="text-xs uppercase tracking-wider text-neutral-500 font-medium">Airports</span>
            <p className="text-2xl font-semibold mt-1">
              {new Set(flights.flatMap((f) => [f.origin, f.destination])).size}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800/80">
            <span className="text-xs uppercase tracking-wider text-neutral-500 font-medium">Airlines</span>
            <p className="text-2xl font-semibold mt-1">
              {new Set(flights.map((f) => f.airline)).size}
            </p>
          </div>
        </section>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
          <input
            type="text"
            placeholder="Search flights, routes, or airlines..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-neutral-900 border border-neutral-800 rounded-lg pl-10 pr-4 py-2.5 text-sm text-neutral-200 placeholder-neutral-500 focus:outline-none focus:border-neutral-600 transition-colors"
          />
        </div>

        {/* Flight List */}
        <div className="space-y-3">
          {filteredFlights.map((flight) => (
            <div
              key={flight.id}
              className="p-4 rounded-xl bg-neutral-900/40 border border-neutral-800/60 hover:border-neutral-700/80 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <div className="p-2.5 rounded-lg bg-neutral-800/60 text-neutral-300">
                  <Plane className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-lg text-neutral-100">{flight.origin}</span>
                    <span className="text-xs text-neutral-500">→</span>
                    <span className="font-bold text-lg text-neutral-100">{flight.destination}</span>
                    <span className="ml-2 text-xs text-neutral-400 bg-neutral-800 px-2 py-0.5 rounded">
                      {flight.flightNumber}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-400 mt-0.5">{flight.airline} • {flight.aircraft}</p>
                </div>
              </div>

              <div className="flex items-center gap-6 text-xs text-neutral-400 self-end sm:self-center">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                  {flight.date}
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-neutral-500" />
                  {flight.duration}
                </div>
                <span className="text-neutral-500 font-mono bg-neutral-800/40 px-2 py-1 rounded">
                  {flight.seat}
                </span>
              </div>
            </div>
          ))}

          {filteredFlights.length === 0 && (
            <div className="text-center py-12 text-neutral-500 text-sm">
              No flights found matching your search.
            </div>
          )}
        </div>
      </div>

      {/* Modal for adding a flight */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 w-full max-w-md shadow-2xl">
            <h2 className="text-lg font-semibold text-neutral-100 mb-4">Log New Flight</h2>
            <form onSubmit={handleAddFlight} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Flight No. (e.g. AA 100)"
                  required
                  value={newFlight.flightNumber}
                  onChange={(e) => setNewFlight({ ...newFlight, flightNumber: e.target.value })}
                  className="bg-neutral-800 border border-neutral-700/60 rounded-lg p-2.5 text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-neutral-500"
                />
                <input
                  type="text"
                  placeholder="Airline"
                  value={newFlight.airline}
                  onChange={(e) => setNewFlight({ ...newFlight, airline: e.target.value })}
                  className="bg-neutral-800 border border-neutral-700/60 rounded-lg p-2.5 text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-neutral-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Origin (e.g. SFO)"
                  required
                  value={newFlight.origin}
                  onChange={(e) => setNewFlight({ ...newFlight, origin: e.target.value.toUpperCase() })}
                  className="bg-neutral-800 border border-neutral-700/60 rounded-lg p-2.5 text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-neutral-500"
                />
                <input
                  type="text"
                  placeholder="Destination (e.g. JFK)"
                  required
                  value={newFlight.destination}
                  onChange={(e) => setNewFlight({ ...newFlight, destination: e.target.value.toUpperCase() })}
                  className="bg-neutral-800 border border-neutral-700/60 rounded-lg p-2.5 text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-neutral-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="date"
                  value={newFlight.date}
                  onChange={(e) => setNewFlight({ ...newFlight, date: e.target.value })}
                  className="bg-neutral-800 border border-neutral-700/60 rounded-lg p-2.5 text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-neutral-500"
                />
                <input
                  type="text"
                  placeholder="Duration (e.g. 5h 30m)"
                  value={newFlight.duration}
                  onChange={(e) => setNewFlight({ ...newFlight, duration: e.target.value })}
                  className="bg-neutral-800 border border-neutral-700/60 rounded-lg p-2.5 text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-neutral-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Aircraft (e.g. A320)"
                  value={newFlight.aircraft}
                  onChange={(e) => setNewFlight({ ...newFlight, aircraft: e.target.value })}
                  className="bg-neutral-800 border border-neutral-700/60 rounded-lg p-2.5 text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-neutral-500"
                />
                <input
                  type="text"
                  placeholder="Seat (e.g. 14C)"
                  value={newFlight.seat}
                  onChange={(e) => setNewFlight({ ...newFlight, seat: e.target.value })}
                  className="bg-neutral-800 border border-neutral-700/60 rounded-lg p-2.5 text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-neutral-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm text-neutral-400 hover:text-neutral-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium bg-neutral-100 text-neutral-900 rounded-lg hover:bg-white transition-colors"
                >
                  Save Flight
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}