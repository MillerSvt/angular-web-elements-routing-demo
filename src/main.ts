import {createApplication} from '@angular/platform-browser';
import {inject, provideEnvironmentInitializer, provideZonelessChangeDetection} from '@angular/core';
import {provideRouter, Router} from '@angular/router';
import {Page1} from './app/pages/page1/page1';
import {Page2} from './app/pages/page2/page2';
import {createCustomElement} from '@angular/elements';
import {Test} from './app/elements/test/test';
import {provideVirtualLocationStrategy} from './app/utils/provide-virtual-location-strategy';

(async () => {
  const appRef = await createApplication({
    providers: [
      provideZonelessChangeDetection(),
      provideRouter([
        {
          path: 'page-1',
          component: Page1,
        },
        {
          path: 'page-2',
          component: Page2,
        },
        {
          path: '**',
          redirectTo: 'page-1',
          pathMatch: 'full',
        }
      ]),
      provideVirtualLocationStrategy(),
      provideEnvironmentInitializer(() => {
        inject(Router).initialNavigation();
      }),
    ]
  });

  const NgElement = createCustomElement(Test, {injector: appRef.injector});

  customElements.define('test-web-element', NgElement);
})();
