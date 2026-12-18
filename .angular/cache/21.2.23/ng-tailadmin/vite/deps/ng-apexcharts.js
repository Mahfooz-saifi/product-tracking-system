import {
  isPlatformBrowser,
  isPlatformServer
} from "./chunk-BUMM7JO4.js";
import "./chunk-MD6RIK7K.js";
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Injectable,
  Injector,
  Input,
  NgModule,
  NgZone,
  Output,
  PLATFORM_ID,
  PendingTasks,
  TransferState,
  ViewChild,
  afterEveryRender,
  afterNextRender,
  effect,
  inject,
  input,
  makeStateKey,
  output,
  runInInjectionContext,
  setClassMetadata,
  signal,
  untracked,
  viewChild,
  ɵɵInheritDefinitionFeature,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdomElement,
  ɵɵgetInheritedFactory,
  ɵɵqueryAdvance,
  ɵɵviewQuerySignal
} from "./chunk-7HTR5TMP.js";
import "./chunk-RSS3ODKE.js";
import {
  __async
} from "./chunk-I6DCS273.js";

// node_modules/ng-apexcharts/fesm2022/ng-apexcharts.mjs
var _c0 = ["chart"];
var STRUCTURAL_INPUTS = ["annotations", "chart", "colors", "dataLabels", "stroke", "labels", "legend", "fill", "tooltip", "plotOptions", "responsive", "markers", "noData", "parsing", "xaxis", "yaxis", "forecastDataPoints", "grid", "states", "title", "subtitle", "theme"];
function structuralEquals(a, b) {
  return STRUCTURAL_INPUTS.every((key) => a[key] === b[key]);
}
var ChartComponent = class _ChartComponent {
  constructor() {
    this.chart = input(
      ...ngDevMode ? [void 0, {
        debugName: "chart"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.annotations = input(
      ...ngDevMode ? [void 0, {
        debugName: "annotations"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.colors = input(
      ...ngDevMode ? [void 0, {
        debugName: "colors"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.dataLabels = input(
      ...ngDevMode ? [void 0, {
        debugName: "dataLabels"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.series = input(
      ...ngDevMode ? [void 0, {
        debugName: "series"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.stroke = input(
      ...ngDevMode ? [void 0, {
        debugName: "stroke"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.labels = input(
      ...ngDevMode ? [void 0, {
        debugName: "labels"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.legend = input(
      ...ngDevMode ? [void 0, {
        debugName: "legend"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.markers = input(
      ...ngDevMode ? [void 0, {
        debugName: "markers"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.noData = input(
      ...ngDevMode ? [void 0, {
        debugName: "noData"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.parsing = input(
      ...ngDevMode ? [void 0, {
        debugName: "parsing"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.fill = input(
      ...ngDevMode ? [void 0, {
        debugName: "fill"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.tooltip = input(
      ...ngDevMode ? [void 0, {
        debugName: "tooltip"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.plotOptions = input(
      ...ngDevMode ? [void 0, {
        debugName: "plotOptions"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.responsive = input(
      ...ngDevMode ? [void 0, {
        debugName: "responsive"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.xaxis = input(
      ...ngDevMode ? [void 0, {
        debugName: "xaxis"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.yaxis = input(
      ...ngDevMode ? [void 0, {
        debugName: "yaxis"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.forecastDataPoints = input(
      ...ngDevMode ? [void 0, {
        debugName: "forecastDataPoints"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.grid = input(
      ...ngDevMode ? [void 0, {
        debugName: "grid"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.states = input(
      ...ngDevMode ? [void 0, {
        debugName: "states"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.title = input(
      ...ngDevMode ? [void 0, {
        debugName: "title"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.subtitle = input(
      ...ngDevMode ? [void 0, {
        debugName: "subtitle"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.theme = input(
      ...ngDevMode ? [void 0, {
        debugName: "theme"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.autoUpdateSeries = input(
      true,
      ...ngDevMode ? [{
        debugName: "autoUpdateSeries"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.chartReady = output();
    this.chartInstance = signal(
      null,
      ...ngDevMode ? [{
        debugName: "chartInstance"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.chartElement = viewChild.required(
      "chart",
      ...ngDevMode ? [{
        debugName: "chartElement"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.ngZone = inject(NgZone);
    this.isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
    this._destroyed = false;
    this._injector = inject(Injector);
    this.waitingForConnectedRef = null;
    this.appliedStructural = null;
    this.createScheduled = false;
    if (this.isBrowser) {
      effect(() => {
        const structural = this.readStructuralInputs();
        const series = this.series();
        untracked(() => this.applyChanges(structural, series));
      });
    }
  }
  ngOnDestroy() {
    this.destroy();
    this._destroyed = true;
  }
  /** Determine if the host element is connected to the document */
  get isConnected() {
    return this.chartElement()?.nativeElement.isConnected;
  }
  /** Tracked read of every structural input. Must run inside a reactive context. */
  readStructuralInputs() {
    const snapshot = {};
    for (const key of STRUCTURAL_INPUTS) {
      snapshot[key] = this[key]();
    }
    return snapshot;
  }
  /**
   * Route an input change to either the cheap `updateSeries()` path or a full
   * re-create, mirroring what the chart currently has applied.
   */
  applyChanges(structural, series) {
    const hasAnyOption = !!series || STRUCTURAL_INPUTS.some((key) => structural[key]);
    if (!hasAnyOption) {
      return;
    }
    if (this.createScheduled || this.waitingForConnectedRef) {
      return;
    }
    const seriesOnlyChange = this.chartInstance() !== null && this.autoUpdateSeries() && this.appliedStructural !== null && structuralEquals(this.appliedStructural, structural) && !!series;
    if (seriesOnlyChange) {
      this.updateSeries(series, true);
      return;
    }
    this.createScheduled = true;
    afterNextRender({
      read: () => this.createElement()
    }, {
      injector: this._injector
    });
  }
  /** @internal Extracted to allow subclasses and tests to swap the ApexCharts bundle. */
  importApexCharts() {
    return import("./apexcharts.esm-26T5LG4D.js");
  }
  createElement() {
    return __async(this, null, function* () {
      const {
        default: ApexCharts
      } = yield this.importApexCharts();
      window.ApexCharts ||= ApexCharts;
      if (this._destroyed) return;
      if (!this.isConnected) {
        this.waitForConnected();
        return;
      }
      const structural = untracked(() => this.readStructuralInputs());
      const series = untracked(this.series);
      const options = {};
      for (const key of STRUCTURAL_INPUTS) {
        if (structural[key]) {
          options[key] = structural[key];
        }
      }
      if (series) {
        options.series = series;
      }
      this.appliedStructural = structural;
      this.createScheduled = false;
      this.destroy();
      const chartInstance = this.ngZone.runOutsideAngular(() => new ApexCharts(this.chartElement().nativeElement, options));
      this.chartInstance.set(chartInstance);
      this.render();
      this.chartReady.emit({
        chartObj: chartInstance
      });
    });
  }
  render() {
    if (this.isConnected) {
      return this.ngZone.runOutsideAngular(() => this.chartInstance()?.render());
    } else {
      this.waitForConnected();
    }
  }
  updateOptions(options, redrawPaths, animate, updateSyncedCharts) {
    return this.ngZone.runOutsideAngular(() => this.chartInstance()?.updateOptions(options, redrawPaths, animate, updateSyncedCharts));
  }
  updateSeries(newSeries, animate) {
    return this.ngZone.runOutsideAngular(() => this.chartInstance()?.updateSeries(newSeries, animate));
  }
  appendSeries(newSeries, animate) {
    this.ngZone.runOutsideAngular(() => this.chartInstance()?.appendSeries(newSeries, animate));
  }
  appendData(newData) {
    this.ngZone.runOutsideAngular(() => this.chartInstance()?.appendData(newData));
  }
  highlightSeries(seriesName) {
    return this.ngZone.runOutsideAngular(() => this.chartInstance()?.highlightSeries(seriesName));
  }
  toggleSeries(seriesName) {
    return this.ngZone.runOutsideAngular(() => this.chartInstance()?.toggleSeries(seriesName));
  }
  showSeries(seriesName) {
    this.ngZone.runOutsideAngular(() => this.chartInstance()?.showSeries(seriesName));
  }
  hideSeries(seriesName) {
    this.ngZone.runOutsideAngular(() => this.chartInstance()?.hideSeries(seriesName));
  }
  resetSeries() {
    this.ngZone.runOutsideAngular(() => this.chartInstance()?.resetSeries());
  }
  zoomX(min, max) {
    this.ngZone.runOutsideAngular(() => this.chartInstance()?.zoomX(min, max));
  }
  toggleDataPointSelection(seriesIndex, dataPointIndex) {
    this.ngZone.runOutsideAngular(() => this.chartInstance()?.toggleDataPointSelection(seriesIndex, dataPointIndex));
  }
  destroy() {
    this.chartInstance()?.destroy();
    this.chartInstance.set(null);
  }
  setLocale(localeName) {
    this.ngZone.runOutsideAngular(() => this.chartInstance()?.setLocale(localeName));
  }
  paper() {
    this.ngZone.runOutsideAngular(() => this.chartInstance()?.paper());
  }
  addXaxisAnnotation(options, pushToMemory, context) {
    this.ngZone.runOutsideAngular(() => this.chartInstance()?.addXaxisAnnotation(options, pushToMemory, context));
  }
  addYaxisAnnotation(options, pushToMemory, context) {
    this.ngZone.runOutsideAngular(() => this.chartInstance()?.addYaxisAnnotation(options, pushToMemory, context));
  }
  addPointAnnotation(options, pushToMemory, context) {
    this.ngZone.runOutsideAngular(() => this.chartInstance()?.addPointAnnotation(options, pushToMemory, context));
  }
  removeAnnotation(id, options) {
    this.ngZone.runOutsideAngular(() => this.chartInstance()?.removeAnnotation(id, options));
  }
  clearAnnotations(options) {
    this.ngZone.runOutsideAngular(() => this.chartInstance()?.clearAnnotations(options));
  }
  dataURI(options) {
    return this.chartInstance()?.dataURI(options);
  }
  waitForConnected() {
    if (this.waitingForConnectedRef) {
      return;
    }
    this.waitingForConnectedRef = afterEveryRender({
      read: () => {
        if (this.isConnected) {
          this.waitingForConnectedRef?.destroy();
          this.waitingForConnectedRef = null;
          this.createElement();
        }
      }
    }, {
      injector: this._injector
    });
  }
  static {
    this.ɵfac = function ChartComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ChartComponent)();
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _ChartComponent,
      selectors: [["apx-chart"]],
      viewQuery: function ChartComponent_Query(rf, ctx) {
        if (rf & 1) {
          ɵɵviewQuerySignal(ctx.chartElement, _c0, 5);
        }
        if (rf & 2) {
          ɵɵqueryAdvance();
        }
      },
      inputs: {
        chart: [1, "chart"],
        annotations: [1, "annotations"],
        colors: [1, "colors"],
        dataLabels: [1, "dataLabels"],
        series: [1, "series"],
        stroke: [1, "stroke"],
        labels: [1, "labels"],
        legend: [1, "legend"],
        markers: [1, "markers"],
        noData: [1, "noData"],
        parsing: [1, "parsing"],
        fill: [1, "fill"],
        tooltip: [1, "tooltip"],
        plotOptions: [1, "plotOptions"],
        responsive: [1, "responsive"],
        xaxis: [1, "xaxis"],
        yaxis: [1, "yaxis"],
        forecastDataPoints: [1, "forecastDataPoints"],
        grid: [1, "grid"],
        states: [1, "states"],
        title: [1, "title"],
        subtitle: [1, "subtitle"],
        theme: [1, "theme"],
        autoUpdateSeries: [1, "autoUpdateSeries"]
      },
      outputs: {
        chartReady: "chartReady"
      },
      decls: 2,
      vars: 0,
      consts: [["chart", ""]],
      template: function ChartComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵdomElement(0, "div", null, 0);
        }
      },
      encapsulation: 2,
      changeDetection: 0
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ChartComponent, [{
    type: Component,
    args: [{
      selector: "apx-chart",
      template: `<div #chart></div>`,
      changeDetection: ChangeDetectionStrategy.OnPush,
      standalone: true
    }]
  }], () => [], {
    chart: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "chart",
        required: false
      }]
    }],
    annotations: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "annotations",
        required: false
      }]
    }],
    colors: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "colors",
        required: false
      }]
    }],
    dataLabels: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "dataLabels",
        required: false
      }]
    }],
    series: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "series",
        required: false
      }]
    }],
    stroke: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "stroke",
        required: false
      }]
    }],
    labels: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "labels",
        required: false
      }]
    }],
    legend: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "legend",
        required: false
      }]
    }],
    markers: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "markers",
        required: false
      }]
    }],
    noData: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "noData",
        required: false
      }]
    }],
    parsing: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "parsing",
        required: false
      }]
    }],
    fill: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "fill",
        required: false
      }]
    }],
    tooltip: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "tooltip",
        required: false
      }]
    }],
    plotOptions: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "plotOptions",
        required: false
      }]
    }],
    responsive: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "responsive",
        required: false
      }]
    }],
    xaxis: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "xaxis",
        required: false
      }]
    }],
    yaxis: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "yaxis",
        required: false
      }]
    }],
    forecastDataPoints: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "forecastDataPoints",
        required: false
      }]
    }],
    grid: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "grid",
        required: false
      }]
    }],
    states: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "states",
        required: false
      }]
    }],
    title: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "title",
        required: false
      }]
    }],
    subtitle: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "subtitle",
        required: false
      }]
    }],
    theme: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "theme",
        required: false
      }]
    }],
    autoUpdateSeries: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "autoUpdateSeries",
        required: false
      }]
    }],
    chartReady: [{
      type: Output,
      args: ["chartReady"]
    }],
    chartElement: [{
      type: ViewChild,
      args: ["chart", {
        isSignal: true
      }]
    }]
  });
})();
var ChartCoreComponent = class _ChartCoreComponent extends ChartComponent {
  importApexCharts() {
    return import("./core.esm-5CU6FCE2.js");
  }
  static {
    this.ɵfac = /* @__PURE__ */ (() => {
      let ɵChartCoreComponent_BaseFactory;
      return function ChartCoreComponent_Factory(__ngFactoryType__) {
        return (ɵChartCoreComponent_BaseFactory || (ɵChartCoreComponent_BaseFactory = ɵɵgetInheritedFactory(_ChartCoreComponent)))(__ngFactoryType__ || _ChartCoreComponent);
      };
    })();
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _ChartCoreComponent,
      selectors: [["apx-chart-core"]],
      features: [ɵɵInheritDefinitionFeature],
      decls: 2,
      vars: 0,
      consts: [["chart", ""]],
      template: function ChartCoreComponent_Template(rf, ctx) {
        if (rf & 1) {
          ɵɵdomElement(0, "div", null, 0);
        }
      },
      encapsulation: 2,
      changeDetection: 0
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ChartCoreComponent, [{
    type: Component,
    args: [{
      selector: "apx-chart-core",
      template: `<div #chart></div>`,
      changeDetection: ChangeDetectionStrategy.OnPush,
      standalone: true
    }]
  }], null, null);
})();
var ChartSSRService = class _ChartSSRService {
  constructor() {
    this.instanceCounter = 0;
  }
  nextInstanceId() {
    return this.instanceCounter++;
  }
  /** @internal Extracted to allow spying in unit tests without importing actual SSR bundle. */
  importSSRModule() {
    return import("./apexcharts.ssr.esm-Z5ILN23I.js");
  }
  renderToHTML(_0) {
    return __async(this, arguments, function* (options, ssrOptions = {}) {
      const {
        default: ApexCharts
      } = yield this.importSSRModule();
      return ApexCharts.renderToHTML(options, ssrOptions);
    });
  }
  renderToString(_0) {
    return __async(this, arguments, function* (options, ssrOptions = {}) {
      const {
        default: ApexCharts
      } = yield this.importSSRModule();
      return ApexCharts.renderToString(options, ssrOptions);
    });
  }
  static {
    this.ɵfac = function ChartSSRService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ChartSSRService)();
    };
  }
  static {
    this.ɵprov = ɵɵdefineInjectable({
      token: _ChartSSRService,
      factory: _ChartSSRService.ɵfac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ChartSSRService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var ChartSSRComponent = class _ChartSSRComponent {
  constructor() {
    this.options = input.required(
      ...ngDevMode ? [{
        debugName: "options"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.width = input(
      400,
      ...ngDevMode ? [{
        debugName: "width"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.height = input(
      300,
      ...ngDevMode ? [{
        debugName: "height"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.chartSSRService = inject(ChartSSRService);
    this.pendingTasks = inject(PendingTasks);
    this.el = inject(ElementRef);
    this.transferState = inject(TransferState);
    this.stateKey = makeStateKey(`apx-chart-ssr-${this.chartSSRService.nextInstanceId()}`);
    this.isServer = isPlatformServer(inject(PLATFORM_ID));
    if (!this.isServer) {
      afterNextRender(() => {
        const host = this.el.nativeElement;
        const html = this.transferState.get(this.stateKey, "");
        this.transferState.remove(this.stateKey);
        if (html) {
          const {
            svgOuter,
            config
          } = JSON.parse(html);
          const parser = new DOMParser();
          const svgDoc = parser.parseFromString(svgOuter, "image/svg+xml");
          const svgEl = document.importNode(svgDoc.documentElement, true);
          const wrapper = document.createElement("div");
          wrapper.className = "apexcharts-ssr-wrapper";
          wrapper.setAttribute("data-apexcharts-hydrate", "");
          if (config) wrapper.setAttribute("data-apexcharts-config", config);
          wrapper.appendChild(svgEl);
          host.innerHTML = "";
          host.appendChild(wrapper);
        }
      });
    }
  }
  ngOnInit() {
    return __async(this, null, function* () {
      if (!this.isServer) return;
      const done = this.pendingTasks.add();
      const ssrOptions = {
        width: this.width(),
        height: this.height()
      };
      try {
        const [html, svgOuter] = yield Promise.all([this.chartSSRService.renderToHTML(this.options(), ssrOptions), this.chartSSRService.renderToString(this.options(), ssrOptions)]);
        const configMatch = html.match(/data-apexcharts-config="([^"]*)"/);
        const config = configMatch?.[1] ?? "";
        this.transferState.set(this.stateKey, JSON.stringify({
          svgOuter,
          config
        }));
        this.el.nativeElement.innerHTML = html;
      } finally {
        done();
      }
    });
  }
  static {
    this.ɵfac = function ChartSSRComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ChartSSRComponent)();
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _ChartSSRComponent,
      selectors: [["apx-chart-ssr"]],
      hostAttrs: ["ngSkipHydration", "true"],
      inputs: {
        options: [1, "options"],
        width: [1, "width"],
        height: [1, "height"]
      },
      decls: 0,
      vars: 0,
      template: function ChartSSRComponent_Template(rf, ctx) {
      },
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ChartSSRComponent, [{
    type: Component,
    args: [{
      selector: "apx-chart-ssr",
      template: ``,
      standalone: true,
      host: {
        ngSkipHydration: "true"
      }
    }]
  }], () => [], {
    options: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "options",
        required: true
      }]
    }],
    width: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "width",
        required: false
      }]
    }],
    height: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "height",
        required: false
      }]
    }]
  });
})();
var ChartHydrateComponent = class _ChartHydrateComponent {
  constructor() {
    this.clientOptions = input(
      {},
      ...ngDevMode ? [{
        debugName: "clientOptions"
      }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.el = inject(ElementRef);
    this.ngZone = inject(NgZone);
    this.injector = inject(Injector);
    this.isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
    this.chartObj = null;
  }
  ngOnInit() {
    if (!this.isBrowser) return;
    runInInjectionContext(this.injector, () => afterNextRender(() => __async(this, null, function* () {
      const host = this.el.nativeElement;
      const ssrEl = host.parentElement?.querySelector("[data-apexcharts-hydrate]");
      if (!ssrEl) {
        console.warn("[ng-apexcharts] ChartHydrateComponent: No [data-apexcharts-hydrate] element found. Ensure <apx-chart-ssr> precedes <apx-chart-hydrate> in the same container.");
        return;
      }
      const {
        default: ApexCharts
      } = yield this.importClientModule();
      try {
        this.chartObj = this.ngZone.runOutsideAngular(() => ApexCharts.hydrate(ssrEl, this.clientOptions()));
      } catch (error) {
        console.error("[ng-apexcharts] ChartHydrateComponent: Failed to hydrate chart.", error);
      }
    })));
  }
  /** @internal Extracted to allow spying in unit tests without importing actual SSR/hydrate bundle. */
  importClientModule() {
    return import("./apexcharts.ssr.esm-Z5ILN23I.js");
  }
  ngOnDestroy() {
    this.chartObj?.destroy();
    this.chartObj = null;
  }
  static {
    this.ɵfac = function ChartHydrateComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ChartHydrateComponent)();
    };
  }
  static {
    this.ɵcmp = ɵɵdefineComponent({
      type: _ChartHydrateComponent,
      selectors: [["apx-chart-hydrate"]],
      inputs: {
        clientOptions: [1, "clientOptions"]
      },
      decls: 0,
      vars: 0,
      template: function ChartHydrateComponent_Template(rf, ctx) {
      },
      encapsulation: 2
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ChartHydrateComponent, [{
    type: Component,
    args: [{
      selector: "apx-chart-hydrate",
      template: ``,
      standalone: true
    }]
  }], null, {
    clientOptions: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "clientOptions",
        required: false
      }]
    }]
  });
})();
var declarations = [ChartComponent, ChartCoreComponent, ChartSSRComponent, ChartHydrateComponent];
var NgApexchartsModule = class _NgApexchartsModule {
  static {
    this.ɵfac = function NgApexchartsModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NgApexchartsModule)();
    };
  }
  static {
    this.ɵmod = ɵɵdefineNgModule({
      type: _NgApexchartsModule,
      imports: [ChartComponent, ChartCoreComponent, ChartSSRComponent, ChartHydrateComponent],
      exports: [ChartComponent, ChartCoreComponent, ChartSSRComponent, ChartHydrateComponent]
    });
  }
  static {
    this.ɵinj = ɵɵdefineInjector({});
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgApexchartsModule, [{
    type: NgModule,
    args: [{
      imports: [declarations],
      exports: [declarations]
    }]
  }], null, null);
})();
export {
  ChartComponent,
  ChartCoreComponent,
  ChartHydrateComponent,
  ChartSSRComponent,
  ChartSSRService,
  NgApexchartsModule
};
//# sourceMappingURL=ng-apexcharts.js.map
