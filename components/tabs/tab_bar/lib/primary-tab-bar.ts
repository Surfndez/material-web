/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import {html, TemplateResult} from 'lit';
import {ClassInfo, classMap} from 'lit/directives/class-map';

import {PrimaryTab} from '../../tab/lib/primary-tab';

import {TabBar} from './tab-bar';

export class PrimaryTabBar extends TabBar {
  protected override getRootClasses(): ClassInfo {
    return {
      ...super.getRootClasses(),
      'md3-tab-bar--primary': true,
    };
  }

  protected override renderTabScroller(classes: ClassInfo): TemplateResult {
    return html`<md-tab-scroller class="${
        classMap(classes)}"><slot></slot></md-tab-scroller>`;
  }

  // TODO(sorvell): probably want to memoize this and use a `slotChange` event
  protected getTabs() {
    return (this.tabsSlot as HTMLSlotElement)
               .assignedNodes({flatten: true})
               .filter((e: Node) => e instanceof PrimaryTab) as PrimaryTab[];
  }

  protected getActiveTabIndex() {
    const tabElements = this.getTabs();
    const activeElement =
        (this.getRootNode() as ShadowRoot).activeElement as PrimaryTab;
    return tabElements.indexOf(activeElement);
  }
}
