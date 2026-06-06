/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Switch, Route } from "wouter";
import Home from "./components/Home";
import NotFound from "./components/NotFound";

export default function App() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

