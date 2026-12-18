import {
  Component,
  AfterViewInit,
  OnDestroy
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import * as L from 'leaflet';


interface LiveOfficer {

  id: number;

  name: string;

  role: string;

  latitude: number;

  longitude: number;

  status: string;

  speed: number;

  lastUpdated: string;

  insideGeofence: boolean;

}


@Component({
  selector: 'app-live-tracking',
  standalone: true,

  imports: [
    CommonModule
  ],

  templateUrl: './live-tracking.component.html',
  styleUrl: './live-tracking.component.css'
})
export class LiveTrackingComponent
  implements AfterViewInit, OnDestroy {


  private map!: L.Map;


  private officerMarkers =
    new Map<number, L.Marker>();


  private officerRoutes =
    new Map<number, L.Polyline>();


  private officerRoutePoints =
    new Map<number, L.LatLng[]>();


  private liveInterval: any;


  private animationFrames =
    new Map<number, number>();


  officers: LiveOfficer[] = [

    {
      id: 1,

      name: 'Arshad Khan',

      role: 'JE',

      latitude: 26.8467,

      longitude: 80.9462,

      status: 'Inside Geofence',

      speed: 5,

      lastUpdated: 'Just now',

      insideGeofence: true
    },

    {
      id: 2,

      name: 'Akash Yadav',

      role: 'AE',

      latitude: 26.8485,

      longitude: 80.9505,

      status: 'Inspection Active',

      speed: 4,

      lastUpdated: 'Just now',

      insideGeofence: true
    },

    {
      id: 3,

      name: 'Deepak Singh',

      role: 'JE',

      latitude: 26.8515,

      longitude: 80.9550,

      status: 'Out of Boundary',

      speed: 3,

      lastUpdated: '2 min ago',

      insideGeofence: false
    }

  ];


  ngAfterViewInit(): void {

    setTimeout(() => {

      this.initializeMap();

      this.startLiveTrackingSimulation();

    }, 300);

  }


  // =========================================================
  // INITIALIZE MAP
  // =========================================================

  private initializeMap(): void {

    this.map =
      L.map(
        'liveTrackingMap',
        {
          zoomControl: true
        }
      );


    // USER KA REQUESTED OSM MAP

    L.tileLayer(
      'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        maxZoom: 19,

        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }
    )
      .addTo(this.map);


    this.addGeofence();


    this.officers.forEach(
      officer => {

        this.createOfficerRoute(
          officer
        );

        this.addOfficerMarker(
          officer
        );

      }
    );


    // ALL OFFICERS + GEOFENCE AREA KO MAP ME FIT KARO

    const bounds =
      L.latLngBounds([]);

    this.officers.forEach(
      officer => {

        bounds.extend(
          [
            officer.latitude,
            officer.longitude
          ]
        );

      }
    );


    if (bounds.isValid()) {

      this.map.fitBounds(
        bounds.pad(0.4)
      );

    }


    setTimeout(() => {

      this.map.invalidateSize(
        true
      );

    }, 500);

  }


  // =========================================================
  // GEOFENCE
  // =========================================================

  private addGeofence(): void {

    const geofenceCoordinates: L.LatLngExpression[] = [

      [
        26.8420,
        80.9380
      ],

      [
        26.8420,
        80.9560
      ],

      [
        26.8520,
        80.9600
      ],

      [
        26.8580,
        80.9500
      ],

      [
        26.8540,
        80.9380
      ]

    ];


    L.polygon(
      geofenceCoordinates,
      {

        color: '#f97316',

        weight: 3,

        fillColor: '#fb923c',

        fillOpacity: 0.15,

        dashArray: '8, 6'

      }
    )
      .addTo(this.map)
      .bindPopup(`
        <div style="min-width:220px;font-family:Arial,sans-serif">

          <strong style="font-size:15px">
            Active Road Geofence
          </strong>

          <br><br>

          <b>Road Code:</b> UP27VR2062

          <br>

          <b>Total Length:</b> 2.300 KM

          <br>

          <b>Status:</b>

          <span style="color:#16a34a;font-weight:bold">
            Active
          </span>

        </div>
      `);

  }


  // =========================================================
  // CREATE WALKING ROUTE
  // =========================================================

  private createOfficerRoute(
    officer: LiveOfficer
  ): void {

    const lat =
      officer.latitude;

    const lng =
      officer.longitude;


    const points: L.LatLng[] = [

      L.latLng(lat, lng),

      L.latLng(
        lat + 0.00020,
        lng + 0.00015
      ),

      L.latLng(
        lat + 0.00035,
        lng + 0.00030
      ),

      L.latLng(
        lat + 0.00050,
        lng + 0.00020
      ),

      L.latLng(
        lat + 0.00065,
        lng + 0.00040
      ),

      L.latLng(
        lat + 0.00080,
        lng + 0.00055
      )

    ];


    this.officerRoutePoints.set(
      officer.id,
      points
    );


    const route =
      L.polyline(
        [points[0]],
        {

          color:
            officer.insideGeofence
              ? '#22c55e'
              : '#ef4444',

          weight: 4,

          opacity: 0.75

        }
      )
        .addTo(this.map);


    this.officerRoutes.set(
      officer.id,
      route
    );

  }


  // =========================================================
  // HUMAN WALKING MARKER
  // =========================================================

  private getOfficerIcon(
    insideGeofence: boolean,
    role: string
  ): L.DivIcon {

    const background =
      insideGeofence
        ? '#16a34a'
        : '#dc2626';


    return L.divIcon({

      className:
        'custom-live-marker',

      html: `
        <div
          style="
            position:relative;
            width:64px;
            height:64px;
            display:flex;
            align-items:center;
            justify-content:center;
          "
        >

          <div
            style="
              position:absolute;
              width:58px;
              height:58px;
              border-radius:50%;
              background:${background};
              opacity:.18;
              animation:livePulse 1.8s infinite;
            "
          ></div>

          <div
            style="
              position:relative;
              z-index:2;
              width:40px;
              height:40px;
              border-radius:50%;
              background:${background};
              color:#fff;
              display:flex;
              align-items:center;
              justify-content:center;
              border:3px solid #fff;
              box-shadow:0 4px 14px rgba(0,0,0,.25);
              font-size:20px;
            "
          >
            🚶
          </div>

          <div
            style="
              position:absolute;
              top:50px;
              left:50%;
              transform:translateX(-50%);
              background:#0f172a;
              color:#fff;
              padding:2px 8px;
              border-radius:999px;
              font-size:10px;
              font-weight:700;
              white-space:nowrap;
              box-shadow:0 2px 8px rgba(0,0,0,.2);
            "
          >
            ${role}
          </div>

        </div>
      `,

      iconSize: [
        64,
        78
      ],

      iconAnchor: [
        32,
        32
      ],

      popupAnchor: [
        0,
        -30
      ]

    });

  }


  // =========================================================
  // ADD MARKER
  // =========================================================

  private addOfficerMarker(
    officer: LiveOfficer
  ): void {

    const marker =
      L.marker(
        [
          officer.latitude,
          officer.longitude
        ],
        {

          icon:
            this.getOfficerIcon(
              officer.insideGeofence,
              officer.role
            )

        }
      )
        .addTo(this.map);


    marker.bindPopup(
      this.getPopupHtml(
        officer
      )
    );


    this.officerMarkers.set(
      officer.id,
      marker
    );

  }


  // =========================================================
  // POPUP
  // =========================================================

  private getPopupHtml(
    officer: LiveOfficer
  ): string {

    const statusColor =
      officer.insideGeofence
        ? '#16a34a'
        : '#dc2626';


    return `
      <div
        style="
          min-width:220px;
          font-family:Arial,sans-serif;
        "
      >

        <div
          style="
            font-size:16px;
            font-weight:700;
            margin-bottom:8px;
          "
        >
          ${officer.name}
        </div>

        <div style="margin-bottom:5px">
          <b>Role:</b> ${officer.role}
        </div>

        <div style="margin-bottom:5px">
          <b>Speed:</b> ${officer.speed} km/h
        </div>

        <div style="margin-bottom:5px">

          <b>Status:</b>

          <span
            style="
              color:${statusColor};
              font-weight:bold;
            "
          >
            ${officer.status}
          </span>

        </div>

        <div>
          <b>Updated:</b> ${officer.lastUpdated}
        </div>

      </div>
    `;

  }


  // =========================================================
  // UPDATE LOCATION
  // =========================================================

  private updateOfficerLocation(
    officerId: number,
    latitude: number,
    longitude: number
  ): void {

    const officer =
      this.officers.find(
        x => x.id === officerId
      );


    if (!officer) {
      return;
    }


    officer.latitude =
      latitude;

    officer.longitude =
      longitude;

    officer.lastUpdated =
      'Just now';


    const marker =
      this.officerMarkers.get(
        officerId
      );


    if (marker) {

      marker.setLatLng(
        [
          latitude,
          longitude
        ]
      );


      marker.setPopupContent(
        this.getPopupHtml(
          officer
        )
      );

    }


    // ADD LIVE WALKING TRAIL

    const route =
      this.officerRoutes.get(
        officerId
      );


    if (route) {

      const routePoints =
        route.getLatLngs() as L.LatLng[];


      routePoints.push(
        L.latLng(
          latitude,
          longitude
        )
      );


      // ONLY LAST 40 POINTS

      if (
        routePoints.length > 40
      ) {

        routePoints.shift();

      }


      route.setLatLngs(
        routePoints
      );

    }

  }


  // =========================================================
  // SMOOTH HUMAN WALKING ANIMATION
  // =========================================================

  private animateOfficer(
    officerId: number,
    fromLat: number,
    fromLng: number,
    toLat: number,
    toLng: number,
    duration: number = 2800
  ): void {

    const startTime =
      performance.now();


    const oldFrame =
      this.animationFrames.get(
        officerId
      );


    if (oldFrame) {

      cancelAnimationFrame(
        oldFrame
      );

    }


    const animate =
      (currentTime: number) => {

        const elapsed =
          currentTime - startTime;


        const progress =
          Math.min(
            elapsed / duration,
            1
          );


        const eased =
          progress < 0.5
            ? 2 * progress * progress
            : 1 -
              Math.pow(
                -2 * progress + 2,
                2
              ) / 2;


        const latitude =
          fromLat +
          (toLat - fromLat) *
          eased;


        const longitude =
          fromLng +
          (toLng - fromLng) *
          eased;


        this.updateOfficerLocation(
          officerId,
          latitude,
          longitude
        );


        if (progress < 1) {

          const frame =
            requestAnimationFrame(
              animate
            );


          this.animationFrames.set(
            officerId,
            frame
          );

        }

      };


    const frame =
      requestAnimationFrame(
        animate
      );


    this.animationFrames.set(
      officerId,
      frame
    );

  }


  // =========================================================
  // LIVE WALKING SIMULATION
  // =========================================================

  private startLiveTrackingSimulation(): void {

    this.liveInterval =
      setInterval(() => {

        this.officers.forEach(
          officer => {

            const currentLat =
              officer.latitude;

            const currentLng =
              officer.longitude;


            const movement =
              0.00035;


            const direction =
              Math.random() *
              Math.PI *
              2;


            const newLatitude =
              currentLat +
              Math.sin(direction) *
              movement;


            const newLongitude =
              currentLng +
              Math.cos(direction) *
              movement;


            officer.speed =
              Math.floor(
                3 + Math.random() * 5
              );


            this.animateOfficer(

              officer.id,

              currentLat,

              currentLng,

              newLatitude,

              newLongitude,

              2800

            );

          }
        );

      }, 3500);

  }


  // =========================================================
  // FOCUS OFFICER
  // =========================================================

  focusOfficer(
    officer: LiveOfficer
  ): void {

    if (!this.map) {
      return;
    }


    this.map.setView(
      [
        officer.latitude,
        officer.longitude
      ],
      18,
      {
        animate: true,
        duration: 1
      }
    );


    const marker =
      this.officerMarkers.get(
        officer.id
      );


    marker?.openPopup();

  }


  // =========================================================
  // COUNTS
  // =========================================================

  getInsideCount(): number {

    return this.officers.filter(
      x => x.insideGeofence
    ).length;

  }


  getOutsideCount(): number {

    return this.officers.filter(
      x => !x.insideGeofence
    ).length;

  }


  // =========================================================
  // DESTROY
  // =========================================================

  ngOnDestroy(): void {

    if (this.liveInterval) {

      clearInterval(
        this.liveInterval
      );

    }


    this.animationFrames.forEach(
      frame => {

        cancelAnimationFrame(
          frame
        );

      }
    );


    this.animationFrames.clear();


    if (this.map) {

      this.map.remove();

    }

  }

}