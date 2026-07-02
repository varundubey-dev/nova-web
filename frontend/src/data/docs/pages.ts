import type { DocPage } from "@/types/types";

import introductionPage from "@data/docs/getting-started/introduction";
import installationPage from "@data/docs/getting-started/installation";
import helloWorldPage from "@data/docs/getting-started/hello-world";
import quickStartPage from "@data/docs/getting-started/quick-start";

import commentsPage from "@data/docs/language-basics/comments";
import outputPage from "@data/docs/language-basics/output";
import primitiveTypesPage from "@data/docs/language-basics/primitive-types";
import variablesPage from "@data/docs/language-basics/variables";
import constantsPage from "@data/docs/language-basics/constants";
import expressionsPage from "@data/docs/language-basics/expressions";

import arraysPage from "@data/docs/collections/arrays";
import typedArraysPage from "@data/docs/collections/typed-arrays";
import multiTypeArraysPage from "@data/docs/collections/multi-type-arrays";
import nestedArraysPage from "@data/docs/collections/nested-arrays";
import arrayIndexingPage from "@data/docs/collections/array-indexing";
import arrayMutationPage from "@data/docs/collections/array-mutation";

import mapSchemasPage from "@data/docs/collections/map-schemas";
import creatingInstancesPage from "@data/docs/collections/creating-instances";
import optionalPropertiesPage from "@data/docs/collections/optional-properties";
import nestedSchemasPage from "@data/docs/collections/nested-schemas";
import arraysOfMapsPage from "@data/docs/collections/arrays-of-maps";
import propertyAccessPage from "@data/docs/collections/property-access";
import propertyMutationPage from "@data/docs/collections/property-mutation";

import conditionalStatementsPage from "@data/docs/control-flow/conditional-statements";
import ternaryOperatorPage from "@data/docs/control-flow/ternary-operator";
import blockScopePage from "@data/docs/control-flow/block-scope";
import variableShadowingPage from "@data/docs/control-flow/variable-shadowing";

import whileLoopsPage from "@data/docs/loops/while-loops";
import rangeLoopsPage from "@data/docs/loops/range-loops";
import arrayIterationPage from "@data/docs/loops/array-iteration";
import nestedLoopsPage from "@data/docs/loops/nested-loops";
import breakPage from "@data/docs/loops/break";
import continuePage from "@data/docs/loops/continue";
import loopScopePage from "@data/docs/loops/loop-scope";
import loopVariablesPage from "@data/docs/loops/loop-variables";

import functionDeclarationsPage from "@data/docs/functions/function-declarations";
import functionCallsPage from "@data/docs/functions/function-calls";
import parametersPage from "@data/docs/functions/parameters";
import returnValuesPage from "@data/docs/functions/return-values";
import returnTypeEnforcementPage from "@data/docs/functions/return-type-enforcement";
import earlyReturnsPage from "@data/docs/functions/early-returns";
import functionScopePage from "@data/docs/functions/function-scope";
import recursionPage from "@data/docs/functions/recursion";

import importsPage from "@data/docs/modules/imports";
import selectiveImportsPage from "@data/docs/modules/selective-imports";
import multilineImportsPage from "@data/docs/modules/multiline-imports";
import modulePathsPage from "@data/docs/modules/module-paths";
import aliasesPage from "@data/docs/modules/aliases";
import exportsPage from "@data/docs/modules/exports";
import moduleResolutionPage from "@data/docs/modules/module-resolution";
import circularImportsPage from "@data/docs/modules/circular-imports";

export const DOC_PAGES = new Map<string, DocPage>([
  ["introduction", introductionPage],
  ["installation", installationPage],
  ["hello-world", helloWorldPage],
  ["quick-start", quickStartPage],

  ["comments", commentsPage],
  ["output", outputPage],
  ["primitive-types", primitiveTypesPage],
  ["variables", variablesPage],
  ["constants", constantsPage],
  ["expressions", expressionsPage],

  ["arrays", arraysPage],
  ["typed-arrays", typedArraysPage],
  ["multi-type-arrays", multiTypeArraysPage],
  ["nested-arrays", nestedArraysPage],
  ["array-indexing", arrayIndexingPage],
  ["array-mutation", arrayMutationPage],

  ["map-schemas", mapSchemasPage],
  ["creating-instances", creatingInstancesPage],
  ["optional-properties", optionalPropertiesPage],
  ["nested-schemas", nestedSchemasPage],
  ["arrays-of-maps", arraysOfMapsPage],
  ["property-access", propertyAccessPage],
  ["property-mutation", propertyMutationPage],

  ["conditional-statements", conditionalStatementsPage],
  ["ternary-operator", ternaryOperatorPage],
  ["block-scope", blockScopePage],
  ["variable-shadowing", variableShadowingPage],

  ["while-loops", whileLoopsPage],
  ["range-loops", rangeLoopsPage],
  ["array-iteration", arrayIterationPage],
  ["nested-loops", nestedLoopsPage],
  ["break", breakPage],
  ["continue", continuePage],
  ["loop-scope", loopScopePage],
  ["loop-variables", loopVariablesPage],

  ["function-declarations", functionDeclarationsPage],
  ["function-calls", functionCallsPage],
  ["parameters", parametersPage],
  ["return-values", returnValuesPage],
  ["return-type-enforcement", returnTypeEnforcementPage],
  ["early-returns", earlyReturnsPage],
  ["function-scope", functionScopePage],
  ["recursion", recursionPage],

  ["imports", importsPage],
  ["selective-imports", selectiveImportsPage],
  ["multiline-imports", multilineImportsPage],
  ["module-paths", modulePathsPage],
  ["aliases", aliasesPage],
  ["exports", exportsPage],
  ["module-resolution", moduleResolutionPage],
  ["circular-imports", circularImportsPage],
]);