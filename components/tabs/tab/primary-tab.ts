/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import '../tab_indicator/tab-indicator';

import {html, TemplateResult} from 'lit';
import {customElement} from 'lit/decorators';
import {ClassInfo, classMap} from 'lit/directives/class-map';

import {PrimaryTab} from './lib/primary-tab';
import {styles as primaryStyles} from './lib/primary-tab-styles.css';
import {styles as sharedStyles} from './lib/shared-styles.css';

export {TabInteractionEventDetail} from './lib/types';

declare global {
  interface HTMLElementTagNameMap {
    'md-primary-tab': MdPrimaryTab;
  }
}

@customElement('md-primary-tab')
export class MdPrimaryTab extends PrimaryTab {
  static override styles = [sharedStyles, primaryStyles];

  protected override renderIndicator(
      indicatorIcon: string, isFadingIndicator: boolean,
      classes: ClassInfo): TemplateResult {
    return html`<md-tab-indicator
         class="${classMap(classes)}"
        .icon="${indicatorIcon}"
        .fade="${isFadingIndicator}"></md-tab-indicator>`;
  }
}
