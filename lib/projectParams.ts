import { QueryTab } from "@geovistory/design-system-web/loader";
import { ProjectNavbarProps } from "../components/layouts/ProjectNavbar.component";

export interface ProjectParams {
    // if true, the project is listed in geovistory.org/
    featured: boolean;
    // if true, the project is listed in geovistory.org/projects
    listed: boolean;

    // preferred classe in entity explorer
    preferredClasses: string[];

    geovID: number;
    geovName: string;

    teiURL: string;
    sparqlURL: string;

    fullName: string;
    shortName: string;
    description: string;

    hasPage: boolean;

    sparqlLinkEnabled: boolean;
    teiLinkEnabled: boolean;
    searchLinkEnabled: boolean;
    ontoExplorerLinkEnabled: boolean;
    sparklisLinkEnabled: boolean;

    headOgImage: string;

    sparqlQueryTabs?: QueryTab[];
}

export const projectsParams: Array<ProjectParams> = [
    // Academic Careers
    {
        geovID: 1483135,
        geovName: "Academic Education & Careers",

        preferredClasses: ["c21", "c859", "c861", "c860", "c850", "c68"],

        featured: true,
        listed: true,

        teiURL: "",
        sparqlURL: "https://sparql.geovistory.org/api_v1_project_1483135",

        fullName: "Academic Education & Careers",
        shortName: "Academic Education & Careers",
        description: "An open collaborative project of the Geovistory community dedicated to the history of science and universities.",

        hasPage: true,
        sparqlLinkEnabled: true,
        searchLinkEnabled: true,
        ontoExplorerLinkEnabled: true,
        sparklisLinkEnabled: true,
        teiLinkEnabled: false,

        headOgImage: "/socialimage/academic-careers.jpg",
        sparqlQueryTabs: [
            {
                name: "Birth Places",
                sparqlEndpoint: "https://sparql.geovistory.org/api_v1_project_1483135",
                selectedPlugin: "mapCircles",
                query: `PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
PREFIX ontome: <https://ontome.net/ontology/>
PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>

SELECT (SAMPLE(?rawLabel) as ?label) (?long as ?lon) ?lat (count(?sv) * 0.5 as ?radius) (count(?sv) as ?number) ("Birth place" as ?type) ?link
WHERE {

    # Geographical Place -had presence-> Presence -was at-> Place (lat/long)
    ?s ontome:p147i/ontome:p148 ?place.

    # Geographical Place -label-> label
    ?s rdfs:label ?rawLabel.

    # Geographical Place -is place of-> Birth
    ?s ontome:p7i ?sv.

    # Extract lat and long from WKT
    bind(replace(str(?place), '<http://www.opengis.net/def/crs/EPSG/0/4326>', "", "i") as ?rep)
    bind(xsd:float(replace(str(?rep), "^[^0-9\\\\.-]*([-]?[0-9\\\\.]+) .*$", "$1" )) as ?long )
    bind(xsd:float(replace( str(?rep), "^.* ([-]?[0-9\\\\.]+)[^0-9\\\\.]*$", "$1" )) as ?lat )

    # Append the project query param to the URI
    bind(concat(str(?s), "?p=1483135") as ?link )

    FILTER(
      BOUND(?lat) && BOUND(?long) &&
      str(?lat) != "NaN" && str(?long) != "NaN" &&
      ?lat >= -90 && ?lat <= 90 &&
      ?long >= -180 && ?long <= 180
    )
}
GROUP BY ?s ?long ?lat ?link
                `,
            },
            {
                name: "Selection of triples",
                sparqlEndpoint: `https://sparql.geovistory.org/api_v1_project_1483135`,
                selectedPlugin: "table",
                query: `PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
PREFIX owl: <http://www.w3.org/2002/07/owl#>
PREFIX xml: <http://www.w3.org/XML/1998/namespace>
PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>
PREFIX geo: <http://www.opengis.net/ont/geosparql#>
PREFIX time: <http://www.w3.org/2006/time#>
PREFIX ontome: <https://ontome.net/ontology/>
PREFIX geov: <http://geovistory.org/resource/>

SELECT ?subject ?predicate ?object
WHERE {
?subject ?predicate ?object .
}
LIMIT 10`,
            },
        ],
    },
    // AMPI
    {
        geovID: 924033,
        geovName: "AMPI",

        preferredClasses: ["c21", "c219", "c635", "c785", "c633"],

        featured: true,
        listed: true,

        teiURL: "",
        sparqlURL: "https://sparql.geovistory.org/api_v1_project_924033",

        fullName: "Tagebücher Anna Maria Preiswerk-Iselin",
        shortName: "Tagebücher Anna Maria Preiswerk-Iselin",
        description: "Digitale Edition der Tagebücher der Anna Maria Preiswerk-Iselin (1758-1840).",

        hasPage: true,
        sparqlLinkEnabled: true,
        searchLinkEnabled: true,
        ontoExplorerLinkEnabled: true,
        sparklisLinkEnabled: true,
        teiLinkEnabled: true,

        headOgImage: "/socialimage/ampi.jpg",
    },

    // Processetti
    {
        geovID: 591,
        geovName: "Processetti",

        preferredClasses: ["c21", "c363", "c636"],

        featured: true,
        listed: true,

        teiURL: "",
        sparqlURL: "https://sparql.geovistory.org/api_v1_project_591",

        fullName: "ANR Processetti",
        shortName: "ANR Processetti",
        description: "Les Processetti : Migration et mariage à Venise au 16ème/17ème siècle.",

        hasPage: true,
        sparqlLinkEnabled: true,
        teiLinkEnabled: false,
        searchLinkEnabled: false,
        ontoExplorerLinkEnabled: false,
        sparklisLinkEnabled: false,

        headOgImage: "/socialimage/processetti.jpg",
    },

    // Maritime History
    {
        geovID: 84760,
        geovName: "Maritime History",

        preferredClasses: ["c523", "c21", "c363", "c522", "c529"],

        featured: true,
        listed: true,

        teiURL: "",
        sparqlURL: "https://sparql.geovistory.org/api_v1_project_84760",

        fullName: "Maritime History",
        shortName: "Maritime History",
        description: "Historical information about the Dutch East India Company, ready to explore and re-use at your hand.",

        hasPage: true,
        sparqlLinkEnabled: true,
        searchLinkEnabled: true,
        ontoExplorerLinkEnabled: true,
        sparklisLinkEnabled: true,
        teiLinkEnabled: false,

        headOgImage: "/socialimage/maritime-history.jpg",
        sparqlQueryTabs: [
            {
                name: "Ship Voyages Map",
                sparqlEndpoint: "https://sparql.geovistory.org/api_v1_project_84760",
                selectedPlugin: "mapCircles",
                query: `PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
PREFIX ontome: <https://ontome.net/ontology/>
PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>

SELECT *
WHERE {
    {
    SELECT ?label (?long as ?lon) ?lat (count(?sv) * 0.5 as ?radius) (count(?sv) as ?number) ("Arrival Place" as ?type) ?link
    WHERE {

    # Geographical Place -had presence-> Presence -was at-> Place (lat/long)
    ?s ontome:p147i/ontome:p148 ?place.

    # Geographical Place -label-> label
    ?s rdfs:label ?label.

    # Geographical Place -is arrival place of-> Ship Voyage
    ?s <https://ontome.net/ontology/p1336i> ?sv.

    # Extract lat and long from WKT
    bind(replace(str(?place), '<http://www.opengis.net/def/crs/EPSG/0/4326>', "", "i") as ?rep)
    bind(xsd:float(replace(str(?rep), "^[^0-9\\\\.-]*([-]?[0-9\\\\.]+) .*$", "$1" )) as ?long )
    bind(xsd:float(replace( str(?rep), "^.* ([-]?[0-9\\\\.]+)[^0-9\\\\.]*$", "$1" )) as ?lat )

    # Append the project query param to the URI
    bind(concat(str(?s), "?p=84760") as ?link )

    FILTER(
      BOUND(?lat) && BOUND(?long) &&
      str(?lat) != "NaN" && str(?long) != "NaN" &&
      ?lat >= -90 && ?lat <= 90 &&
      ?long >= -180 && ?long <= 180
    )
    }
    GROUP BY ?label ?long ?lat ?link
    }
    UNION
    {
    SELECT ?label (?long as ?lon) ?lat (count(?sv) * 0.5 as ?radius) (count(?sv) as ?number) ("Departure Place" as ?type) ?link
    WHERE {

    # Geographical Place -had presence-> Presence -was at-> Place (lat/long)
    ?s ontome:p147i/ontome:p148 ?place.

    # Geographical Place -label-> label
    ?s rdfs:label ?label.

    # Geographical Place -is arrival place of-> Ship Voyage
    ?s <https://ontome.net/ontology/p1335i> ?sv.

    # Extract lat and long from WKT
    bind(replace(str(?place), '<http://www.opengis.net/def/crs/EPSG/0/4326>', "", "i") as ?rep)
    bind(xsd:float(replace(str(?rep), "^[^0-9\\\\.-]*([-]?[0-9\\\\.]+) .*$", "$1" )) as ?long )
    bind(xsd:float(replace( str(?rep), "^.* ([-]?[0-9\\\\.]+)[^0-9\\\\.]*$", "$1" )) as ?lat )

    # Append the project query param to the URI
    bind(concat(str(?s), "?p=84760") as ?link )

    FILTER(
      BOUND(?lat) && BOUND(?long) &&
      str(?lat) != "NaN" && str(?long) != "NaN" &&
      ?lat >= -90 && ?lat <= 90 &&
      ?long >= -180 && ?long <= 180
    )
    }
    GROUP BY ?label ?long ?lat ?link
    }
}`,
            },
            {
                name: "Ship Voyages Timeline",
                sparqlEndpoint: "https://sparql.geovistory.org/api_v1_project_84760",
                selectedPlugin: "timeline",
                query: `PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
PREFIX owl: <http://www.w3.org/2002/07/owl#>
PREFIX xml: <http://www.w3.org/XML/1998/namespace>
PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>
PREFIX geo: <http://www.opengis.net/ont/geosparql#>
PREFIX time: <http://www.w3.org/2006/time#>
PREFIX ontome: <https://ontome.net/ontology/>
PREFIX geov: <http://geovistory.org/resource/>

SELECT (concat(str(?e), "?p=84760") as ?entityLink) (MIN(?date) as ?startDate) (MAX(?date) as ?endDate) (SAMPLE(?l) as ?entityLabel) ?entityClassLabel
WHERE {
    ### Definition of the events we want to display on a timeline
    
    # Geo-Place "Texel NL" -> is departure place of -> ship voyage
    geov:i209502 ^ontome:p1335 ?e .
    # event -> is a -> ship voyages
    ?e a ontome:c523 .
    # Ship voyage -> class label
    ontome:c523 rdfs:label ?entityClassLabel .
    
    ### Join temproal information for the time line ###

    # event -> has -> time span
    ?e ontome:p4 ?timespan.
    # time span -> timeprop -> date time description
    ?timespan ontome:p71|ontome:p72|ontome:p150|ontome:p151|ontome:p152|ontome:p153 ?dtd.
    # date time description -> year;month;day
    ?dtd time:year ?y ; time:month ?m  ; time:day ?d .
    FILTER regex(str(?y), '^-') # necessary because of https://github.com/geovistory/toolbox-streams/issues/124
    # parse to xsd:date
    bind(xsd:date(concat(replace(str(?y), "^-", "" ), replace(str(?m), "^-", "" ),replace(str(?d), "^--", "" ))) as ?date)
    # event -> has -> label
    ?e rdfs:label ?l .
}
GROUP BY ?e ?entityClassLabel
LIMIT 10`,
            },
            {
                name: "Selection of triples",
                sparqlEndpoint: `https://sparql.geovistory.org/api_v1_project_84760`,
                selectedPlugin: "table",
                query: `PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
PREFIX owl: <http://www.w3.org/2002/07/owl#>
PREFIX xml: <http://www.w3.org/XML/1998/namespace>
PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>
PREFIX geo: <http://www.opengis.net/ont/geosparql#>
PREFIX time: <http://www.w3.org/2006/time#>
PREFIX ontome: <https://ontome.net/ontology/>
PREFIX geov: <http://geovistory.org/resource/>

SELECT ?subject ?predicate ?object
WHERE {
    ?subject ?predicate ?object .
}
LIMIT 10`,
            },
        ],
    },

    // EuroClimHist
    {
        geovID: 6529336,
        geovName: "EuroClimHist",

        preferredClasses: [],

        featured: false,
        listed: false,

        teiURL: "",
        sparqlURL: "https://sparql.geovistory.org/api_v1_project_6529336",

        fullName: "Euro-Climhist Database",
        shortName: "Euro-Climhist Database",
        description:
            "The historical climate database Euro-Climhist contains a unique set of data on observations and measurement series of weather phenomena.",

        hasPage: true,
        sparqlLinkEnabled: true,
        searchLinkEnabled: true,
        ontoExplorerLinkEnabled: true,
        sparklisLinkEnabled: true,
        teiLinkEnabled: false,

        headOgImage: "/socialimage/euroclimhist.jpg",
    },

    // EHESS
    {
        geovID: 3354801,
        geovName: "Roma's deportation to Transnistria, 1942-1944",

        preferredClasses: ["c363", "c21", "c68", "c636"],

        featured: true,
        listed: true,

        teiURL: "",
        sparqlURL: "https://sparql.geovistory.org/api_v1_project_3354801",

        fullName: "Roma's deportation to Transnistria, 1942-1944",
        shortName: "Roma's deportation",
        description: "Individual trajectories, and collective fates. ",

        hasPage: true,
        sparqlLinkEnabled: true,
        searchLinkEnabled: true,
        ontoExplorerLinkEnabled: true,
        sparklisLinkEnabled: true,
        teiLinkEnabled: false,

        headOgImage: "/socialimage/romas-deportation.jpg",
    },
    // Softpowarts
    {
        geovID: 3350169,
        geovName: "Softpowarts",

        preferredClasses: ["c363", "c21", "c870", "c247", "c698", "c68"],

        featured: false,
        listed: true,

        teiURL: "",
        sparqlURL: "https://sparql.geovistory.org/api_v1_project_3350169",

        fullName: "Softpowarts",
        shortName: "Softpowarts",
        description: "Le soft power sud-américain : l'usage politique de la circulation des arts de la scène au XXe siècle",

        hasPage: true,
        sparqlLinkEnabled: true,
        searchLinkEnabled: true,
        ontoExplorerLinkEnabled: true,
        sparklisLinkEnabled: true,
        teiLinkEnabled: false,

        headOgImage: "/socialimage/softpowarts.jpg",
    },

    // Roman Senate
    {
        geovID: 941447,
        geovName: "The Roman senate under the tetrarchs",

        preferredClasses: ["c21", "c68", "c363"],

        featured: false,
        listed: true,

        teiURL: "",
        sparqlURL: "https://sparql.geovistory.org/api_v1_project_941447",

        fullName: "The Roman senate under the tetrarchs",
        shortName: "The Roman senate under the tetrarchs",
        description: "A prosopographical collection of members of the senatorial order from 284-306 CE",

        hasPage: true,
        sparqlLinkEnabled: true,
        searchLinkEnabled: true,
        ontoExplorerLinkEnabled: true,
        sparklisLinkEnabled: true,
        teiLinkEnabled: false,

        headOgImage: "/socialimage/roman-senate.jpg",
    },
    // Switzerland & Beyond
    {
        geovID: 153,
        geovName: "Switzerland and Beyond",

        preferredClasses: ["c363", "c21"],

        featured: true,
        listed: true,

        teiURL: "",
        sparqlURL: "https://sparql.geovistory.org/api_v1_project_153",

        fullName: "Switzerland and Beyond",
        shortName: "Switzerland and Beyond",
        description: "Linking Historical People, Places, and Organizations.",

        hasPage: true,
        sparqlLinkEnabled: true,
        searchLinkEnabled: true,
        ontoExplorerLinkEnabled: true,
        sparklisLinkEnabled: true,
        teiLinkEnabled: false,

        headOgImage: "/socialimage/switzerland-and-beyond.jpeg",
    },
    // Student Internationalism
    {
        geovID: 11172552,
        geovName: "From Student Internationalism to Erasmus",

        preferredClasses: [],

        featured: false,
        listed: true,

        teiURL: "",
        sparqlURL: "https://sparql.geovistory.org/api_v1_project_11172552",

        fullName: "From Student Internationalism to Erasmus",
        shortName: "From Student Internationalism to Erasmus",
        description: "From Student Internationalism to Erasmus",

        hasPage: true,
        sparqlLinkEnabled: false,
        searchLinkEnabled: false,
        ontoExplorerLinkEnabled: false,
        sparklisLinkEnabled: false,
        teiLinkEnabled: false,

        headOgImage: "/socialimage/student-internationalism.jpg",
    },

    // Urban Biographies
    {
        geovID: 6619613,
        geovName: "Urban Biographies of the Roman and Late Antique Worlds",

        preferredClasses: ["c21", "c441", "c698"],

        featured: false,
        listed: true,

        teiURL: "",
        sparqlURL: "https://sparql.geovistory.org/api_v1_project_6619613",

        fullName: "Urban Biographies of the Roman and Late Antique Worlds",
        shortName: "Urban Biographies of the Roman and Late Antique Worlds",
        description: "Urban Biographies of the Roman and Late Antique Worlds",

        hasPage: true,
        sparqlLinkEnabled: false,
        searchLinkEnabled: false,
        ontoExplorerLinkEnabled: false,
        sparklisLinkEnabled: false,
        teiLinkEnabled: false,

        headOgImage: "/socialimage/urban-biographies.jpg",
    },

    // Enfants du placard
    {
        geovID: 1458522,
        geovName: "Les « enfants du placard »",

        preferredClasses: [],

        featured: false,
        listed: true,

        teiURL: "",
        sparqlURL: "https://sparql.geovistory.org/api_v1_project_1458522",

        fullName: "Les « enfants du placard »",
        shortName: "Les « enfants du placard »",
        description: "Les « enfants du placard »",

        hasPage: true,
        sparqlLinkEnabled: false,
        searchLinkEnabled: false,
        ontoExplorerLinkEnabled: false,
        sparklisLinkEnabled: false,
        teiLinkEnabled: false,

        headOgImage: "/socialimage/enfants-du-placard.jpg",
    },
    // Basel non-protestants
    {
        geovID: 1719422,
        geovName: "Jüdische & katholische Zentren Basels",

        preferredClasses: ["c363", "c21"],

        featured: false,
        listed: true,

        teiURL: "",
        sparqlURL: "https://sparql.geovistory.org/api_v1_project_1719422",

        fullName: "Jüdische & katholische Zentren Basels",
        shortName: "Jüdische & katholische Zentren Basels",
        description: "Jüdische & katholische Zentren Basels. 1850 – 1914",

        hasPage: true,
        sparqlLinkEnabled: true,
        searchLinkEnabled: true,
        ontoExplorerLinkEnabled: true,
        sparklisLinkEnabled: true,
        teiLinkEnabled: false,

        headOgImage: "/socialimage/basel-non-protestants.jpg",
    },
    // OBJECTive
    {
        geovID: 11200212,
        geovName: "OBJECTive",

        preferredClasses: ["c7", "c23", "c32", "c1289", "c756", "c1290", "c363", "c38", "c535", "c21", "c12", "c212", "c1357", "c1775"],

        featured: false,
        listed: true,

        teiURL: "",
        sparqlURL: "https://sparql-gdb.geovistory.org/OBJECTive",

        fullName: "OBJECTive",
        shortName: "OBJECTive",
        description: "Tracking Objets d'art in Time through the Art Market",

        hasPage: true,
        sparqlLinkEnabled: true,
        searchLinkEnabled: true,
        ontoExplorerLinkEnabled: true,
        sparklisLinkEnabled: true,
        teiLinkEnabled: false,

        headOgImage: "/socialimage/objective.png",
        sparqlQueryTabs: [
            {
                name: "Geographical Places",
                sparqlEndpoint: "https://sparql-gdb.geovistory.org/OBJECTive",
                selectedPlugin: "mapCircles",
                query: `PREFIX core: <https://sdhss.org/ontology/core/>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
PREFIX owl:  <http://www.w3.org/2002/07/owl#>
PREFIX wdt:  <http://www.wikidata.org/prop/direct/>
PREFIX xsd:  <http://www.w3.org/2001/XMLSchema#>

SELECT DISTINCT
  ?label (?long AS ?lon) ?lat ?link
  ("Geographical Place" AS ?type)
  (1 AS ?radius)
WHERE {
  {
    SELECT DISTINCT ?geoplace ?label ?wd
    WHERE {
      ?geoplace a core:C13 ;
                rdfs:label ?label ;
                owl:sameAs ?identifiant .

      FILTER(REGEX(
        STR(?identifiant),
        "^https?://www[.]wikidata[.]org/entity/Q[0-9]+$"
      ))
      BIND(IRI(STR(?identifiant)) AS ?wd)
    }
  }

  SERVICE <https://query.wikidata.org/sparql> {
    ?wd wdt:P625 ?coord .
  }

  FILTER(CONTAINS(STR(?coord), "Point("))
  BIND(STRBEFORE(STRAFTER(STR(?coord), "Point("), ")") AS ?lonlat)
  BIND(xsd:float(STRBEFORE(?lonlat, " ")) AS ?long)
  BIND(xsd:float(STRAFTER(?lonlat, " ")) AS ?lat)
  BIND(CONCAT(STR(?geoplace), "?p=11200212") AS ?link)

  FILTER(
    BOUND(?lat) && BOUND(?long) &&
    STR(?lat) != "NaN" && STR(?long) != "NaN" &&
    ?lat >= -90 && ?lat <= 90 &&
    ?long >= -180 && ?long <= 180
  )
}`,
            },
            {
                name: "Selection of triples",
                sparqlEndpoint: "https://sparql-gdb.geovistory.org/OBJECTive",
                selectedPlugin: "table",
                query: `PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
PREFIX owl: <http://www.w3.org/2002/07/owl#>
PREFIX xml: <http://www.w3.org/XML/1998/namespace>
PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>
PREFIX geo: <http://www.opengis.net/ont/geosparql#>
PREFIX time: <http://www.w3.org/2006/time#>
PREFIX ontome: <https://ontome.net/ontology/>
PREFIX geov: <http://geovistory.org/resource/>

SELECT ?subject ?predicate ?object
WHERE {
  ?subject ?predicate ?object .
}
LIMIT 10`,
            },
            {
                name: "Map: Number of Objects per Place",
                sparqlEndpoint: "https://sparql-gdb.geovistory.org/OBJECTive",
                selectedPlugin: "mapCircles",
                query: `PREFIX core: <https://sdhss.org/ontology/core/>
PREFIX crm:  <http://www.cidoc-crm.org/cidoc-crm/>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
PREFIX owl:  <http://www.w3.org/2002/07/owl#>
PREFIX wdt:  <http://www.wikidata.org/prop/direct/>
PREFIX xsd:  <http://www.w3.org/2001/XMLSchema#>

SELECT
  (CONCAT(STR(?nomLieu), " — ", STR(?radius), " objets") AS ?label)
  (?long AS ?lon) ?lat ?link
  ("Geographical Place" AS ?type) ?radius
WHERE {
  {
    SELECT ?lieu ?nomLieu ?wd
           (SUM(xsd:integer(?nombre)) AS ?radius)
    WHERE {
      {
        SELECT DISTINCT ?lieu ?nomLieu ?wd ?lot ?nombre
        WHERE {
          ?lieu a core:C13 ;
                rdfs:label ?nomLieu ;
                owl:sameAs ?identifiant .

          FILTER(REGEX(
            STR(?identifiant),
            "^https?://www[.]wikidata[.]org/entity/Q[0-9]+$"
          ))
          BIND(IRI(STR(?identifiant)) AS ?wd)

          ?conception a crm:E12 ;
                      core:P6 ?lieu ;
                      crm:P108 ?lot .

          ?lot a core:C52 ;
               core:P22/core:P35/crm:P90 ?nombre .

          FILTER(REGEX(STR(?nombre), "^[0-9]+$"))
        }
      }
    }
    GROUP BY ?lieu ?nomLieu ?wd
  }

  SERVICE <https://query.wikidata.org/sparql> {
    ?wd wdt:P625 ?coord .
  }

  FILTER(CONTAINS(STR(?coord), "Point("))
  BIND(STRBEFORE(STRAFTER(STR(?coord), "Point("), ")") AS ?lonlat)
  BIND(xsd:float(STRBEFORE(?lonlat, " ")) AS ?long)
  BIND(xsd:float(STRAFTER(?lonlat, " ")) AS ?lat)
  BIND(CONCAT(STR(?lieu), "?p=11200212") AS ?link)

  FILTER(
    BOUND(?lat) && BOUND(?long) &&
    STR(?lat) != "NaN" && STR(?long) != "NaN" &&
    ?lat >= -90 && ?lat <= 90 &&
    ?long >= -180 && ?long <= 180
  )
}`,
            },
            {
                name: "Sales and Sales Locations",
                sparqlEndpoint: "https://sparql-gdb.geovistory.org/OBJECTive",
                selectedPlugin: "table",
                query: `PREFIX core: <https://sdhss.org/ontology/core/>
PREFIX crm:  <http://www.cidoc-crm.org/cidoc-crm/>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>

SELECT ?vente ?lieu ?date
       (COUNT(DISTINCT ?lot) AS ?nombreLots)
WHERE {
  ?ressourceVente a crm:E7 ;
                  rdfs:label ?vente ;
                  core:P6 ?ressourceLieu .

  ?ressourceLieu a core:C13 ;
                 rdfs:label ?lieu .

  OPTIONAL { ?ressourceVente crm:P82a ?date . }

  OPTIONAL {
    ?miseEnVente a core:C46 ;
                  core:P5 ?ressourceVente ;
                  crm:P12 ?lot .
    ?lot a core:C52 .
  }
}
GROUP BY ?ressourceVente ?vente ?lieu ?date
ORDER BY ?vente`,
            },
            {
                name: "All Lots of a Sale",
                sparqlEndpoint: "https://sparql-gdb.geovistory.org/OBJECTive",
                selectedPlugin: "table",
                query: `PREFIX core:   <https://sdhss.org/ontology/core/>
PREFIX social: <https://sdhss.org/ontology/social-life-core/>
PREFIX crm:    <http://www.cidoc-crm.org/cidoc-crm/>
PREFIX rdfs:   <http://www.w3.org/2000/01/rdf-schema#>

SELECT DISTINCT ?vente ?lot ?numero ?description
WHERE {
  VALUES ?venteRecherche { "Vente Ayers (1889-03-11)" }

  ?ressourceLot a core:C52 ;
                rdfs:label ?lot ;
                crm:P12 ?miseEnVente ;
                social:P5 ?texte .

  ?miseEnVente a core:C46 ;
                core:P5 ?ressourceVente .

  ?ressourceVente a crm:E7 ;
                  rdfs:label ?vente .

  ?texte a crm:E33 ;
         crm:P190 ?description .

  OPTIONAL { ?ressourceLot crm:P1 ?numero . }

  FILTER(STR(?vente) = STR(?venteRecherche))
}
ORDER BY ?lot`,
            },
            {
                name: "Free Search in Lots and Sales",
                sparqlEndpoint: "https://sparql-gdb.geovistory.org/OBJECTive",
                selectedPlugin: "table",
                query: `PREFIX core:   <https://sdhss.org/ontology/core/>
PREFIX hum:    <https://sdhss.org/ontology/human-activity/>
PREFIX social: <https://sdhss.org/ontology/social-life-core/>
PREFIX crm:    <http://www.cidoc-crm.org/cidoc-crm/>
PREFIX rdfs:   <http://www.w3.org/2000/01/rdf-schema#>

SELECT DISTINCT ?vente ?lot ?numero ?description
WHERE {
  VALUES ?recherche { "Porcelaine" }

  ?ressourceLot a core:C52 ;
                rdfs:label ?lot ;
                crm:P12 ?miseEnVente ;
                social:P5 ?texte .

  ?miseEnVente a core:C46 ;
                core:P5 ?ressourceVente .

  ?ressourceVente a crm:E7 ;
                  rdfs:label ?vente .

  ?texte a crm:E33 ;
         crm:P190 ?description .

  OPTIONAL { ?ressourceLot crm:P1 ?numero . }

  FILTER(
    CONTAINS(LCASE(STR(?description)), LCASE(STR(?recherche)))
    ||
    CONTAINS(LCASE(STR(?lot)), LCASE(STR(?recherche)))
    ||
    CONTAINS(LCASE(STR(?vente)), LCASE(STR(?recherche)))
    ||
    (
      BOUND(?numero) &&
      LCASE(STR(?numero)) = LCASE(STR(?recherche))
    )
    ||
    EXISTS {
      ?ressourceLot core:P66/rdfs:label ?typeObjet .
      FILTER(CONTAINS(
        LCASE(STR(?typeObjet)), LCASE(STR(?recherche))
      ))
    }
    ||
    EXISTS {
      ?ressourceLot hum:P20/rdfs:label ?terme .
      FILTER(CONTAINS(
        LCASE(STR(?terme)), LCASE(STR(?recherche))
      ))
    }
    ||
    EXISTS {
      ?ressourceVente core:P6/rdfs:label ?lieuVente .
      FILTER(CONTAINS(
        LCASE(STR(?lieuVente)), LCASE(STR(?recherche))
      ))
    }
  )
}
ORDER BY ?vente ?lot
LIMIT 100
OFFSET 0`,
            },
            {
                name: "List of Object Types",
                sparqlEndpoint: "https://sparql-gdb.geovistory.org/OBJECTive",
                selectedPlugin: "table",
                query: `PREFIX core: <https://sdhss.org/ontology/core/>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>

SELECT ?type (COUNT(DISTINCT ?lot) AS ?nombreLots)
WHERE {
  ?lot a core:C52 ;
       core:P66 ?terme .

  ?terme a core:C4 ;
         rdfs:label ?type .
}
GROUP BY ?type
ORDER BY DESC(?nombreLots) ?type`,
            },
            {
                name: "Lots of the Selected Type",
                sparqlEndpoint: "https://sparql-gdb.geovistory.org/OBJECTive",
                selectedPlugin: "table",
                query: `PREFIX core:   <https://sdhss.org/ontology/core/>
PREFIX social: <https://sdhss.org/ontology/social-life-core/>
PREFIX crm:    <http://www.cidoc-crm.org/cidoc-crm/>
PREFIX rdfs:   <http://www.w3.org/2000/01/rdf-schema#>

SELECT DISTINCT ?vente ?lot ?numero ?description
WHERE {
  VALUES ?typeRecherche { "Pendule" }

  ?ressourceLot a core:C52 ;
                rdfs:label ?lot ;
                core:P66/rdfs:label ?typeObjet ;
                crm:P12 ?miseEnVente ;
                social:P5 ?texte .

  ?miseEnVente a core:C46 ;
                core:P5 ?ressourceVente .

  ?ressourceVente a crm:E7 ;
                  rdfs:label ?vente .

  ?texte a crm:E33 ;
         crm:P190 ?description .

  OPTIONAL { ?ressourceLot crm:P1 ?numero . }

  FILTER(LCASE(STR(?typeObjet)) = LCASE(STR(?typeRecherche)))
}
ORDER BY ?vente ?lot`,
            },
            {
                name: "List of Materials",
                sparqlEndpoint: "https://sparql-gdb.geovistory.org/OBJECTive",
                selectedPlugin: "table",
                query: `PREFIX core: <https://sdhss.org/ontology/core/>
PREFIX hum:  <https://sdhss.org/ontology/human-activity/>
PREFIX crm:  <http://www.cidoc-crm.org/cidoc-crm/>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>

SELECT ?materiau (COUNT(DISTINCT ?lot) AS ?nombreLots)
WHERE {
  ?lot a core:C52 ;
       hum:P20 ?terme .

  ?terme a core:C53 ;
         crm:P3 "material" ;
         rdfs:label ?materiau .
}
GROUP BY ?materiau
ORDER BY DESC(?nombreLots) ?materiau`,
            },
            {
                name: "Lots of the Selected Material",
                sparqlEndpoint: "https://sparql-gdb.geovistory.org/OBJECTive",
                selectedPlugin: "table",
                query: `PREFIX core:   <https://sdhss.org/ontology/core/>
PREFIX hum:    <https://sdhss.org/ontology/human-activity/>
PREFIX social: <https://sdhss.org/ontology/social-life-core/>
PREFIX crm:    <http://www.cidoc-crm.org/cidoc-crm/>
PREFIX rdfs:   <http://www.w3.org/2000/01/rdf-schema#>

SELECT DISTINCT ?vente ?lot ?numero ?description
WHERE {
  VALUES ?materiauRecherche { "Bronze" }

  ?ressourceLot a core:C52 ;
                rdfs:label ?lot ;
                hum:P20 ?terme ;
                crm:P12 ?miseEnVente ;
                social:P5 ?texte .

  ?terme a core:C53 ;
         crm:P3 "material" ;
         rdfs:label ?materiau .

  ?miseEnVente a core:C46 ;
                core:P5 ?ressourceVente .

  ?ressourceVente a crm:E7 ;
                  rdfs:label ?vente .

  ?texte a crm:E33 ;
         crm:P190 ?description .

  OPTIONAL { ?ressourceLot crm:P1 ?numero . }

  FILTER(LCASE(STR(?materiau)) = LCASE(STR(?materiauRecherche)))
}
ORDER BY ?vente ?lot`,
            },
            {
                name: "Lots by Type × Material",
                sparqlEndpoint: "https://sparql-gdb.geovistory.org/OBJECTive",
                selectedPlugin: "table",
                query: `PREFIX core:   <https://sdhss.org/ontology/core/>
PREFIX hum:    <https://sdhss.org/ontology/human-activity/>
PREFIX social: <https://sdhss.org/ontology/social-life-core/>
PREFIX crm:    <http://www.cidoc-crm.org/cidoc-crm/>
PREFIX rdfs:   <http://www.w3.org/2000/01/rdf-schema#>

SELECT DISTINCT ?vente ?lot ?numero ?description
WHERE {
  VALUES ?typeRecherche { "Sculpture" }
  VALUES ?materiauRecherche { "Bronze" }

  ?ressourceLot a core:C52 ;
                rdfs:label ?lot ;
                core:P66/rdfs:label ?typeObjet ;
                hum:P20 ?termeMateriau ;
                crm:P12 ?miseEnVente ;
                social:P5 ?texte .

  ?termeMateriau a core:C53 ;
                 crm:P3 "material" ;
                 rdfs:label ?materiau .

  ?miseEnVente a core:C46 ;
                core:P5 ?ressourceVente .

  ?ressourceVente a crm:E7 ;
                  rdfs:label ?vente .

  ?texte a crm:E33 ;
         crm:P190 ?description .

  OPTIONAL { ?ressourceLot crm:P1 ?numero . }

  FILTER(LCASE(STR(?typeObjet)) = LCASE(STR(?typeRecherche)))
  FILTER(LCASE(STR(?materiau)) = LCASE(STR(?materiauRecherche)))
}
ORDER BY ?vente ?lot`,
            },
            {
                name: "List of Techniques",
                sparqlEndpoint: "https://sparql-gdb.geovistory.org/OBJECTive",
                selectedPlugin: "table",
                query: `PREFIX core: <https://sdhss.org/ontology/core/>
PREFIX hum:  <https://sdhss.org/ontology/human-activity/>
PREFIX crm:  <http://www.cidoc-crm.org/cidoc-crm/>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>

SELECT ?technique (COUNT(DISTINCT ?lot) AS ?nombreLots)
WHERE {
  ?lot a core:C52 ;
       hum:P20 ?terme .

  ?terme a core:C53 ;
         crm:P3 "technique" ;
         rdfs:label ?technique .
}
GROUP BY ?technique
ORDER BY DESC(?nombreLots) ?technique`,
            },
            {
                name: "Lots of the Selected Technique",
                sparqlEndpoint: "https://sparql-gdb.geovistory.org/OBJECTive",
                selectedPlugin: "table",
                query: `PREFIX core:   <https://sdhss.org/ontology/core/>
PREFIX hum:    <https://sdhss.org/ontology/human-activity/>
PREFIX social: <https://sdhss.org/ontology/social-life-core/>
PREFIX crm:    <http://www.cidoc-crm.org/cidoc-crm/>
PREFIX rdfs:   <http://www.w3.org/2000/01/rdf-schema#>

SELECT DISTINCT ?vente ?lot ?numero ?description
WHERE {
  VALUES ?techniqueRecherche { "Doré" }

  ?ressourceLot a core:C52 ;
                rdfs:label ?lot ;
                hum:P20 ?terme ;
                crm:P12 ?miseEnVente ;
                social:P5 ?texte .

  ?terme a core:C53 ;
         crm:P3 "technique" ;
         rdfs:label ?technique .

  ?miseEnVente a core:C46 ;
                core:P5 ?ressourceVente .

  ?ressourceVente a crm:E7 ;
                  rdfs:label ?vente .

  ?texte a crm:E33 ;
         crm:P190 ?description .

  OPTIONAL { ?ressourceLot crm:P1 ?numero . }

  FILTER(LCASE(STR(?technique)) = LCASE(STR(?techniqueRecherche)))
}
ORDER BY ?vente ?lot`,
            },
            {
                name: "Lots by Material × Technique",
                sparqlEndpoint: "https://sparql-gdb.geovistory.org/OBJECTive",
                selectedPlugin: "table",
                query: `PREFIX core:   <https://sdhss.org/ontology/core/>
PREFIX hum:    <https://sdhss.org/ontology/human-activity/>
PREFIX social: <https://sdhss.org/ontology/social-life-core/>
PREFIX crm:    <http://www.cidoc-crm.org/cidoc-crm/>
PREFIX rdfs:   <http://www.w3.org/2000/01/rdf-schema#>

SELECT DISTINCT ?vente ?lot ?numero ?description
WHERE {
  VALUES ?materiauRecherche { "Bronze" }
  VALUES ?techniqueRecherche { "Doré" }

  ?ressourceLot a core:C52 ;
                rdfs:label ?lot ;
                hum:P20 ?termeMateriau, ?termeTechnique ;
                crm:P12 ?miseEnVente ;
                social:P5 ?texte .

  ?termeMateriau a core:C53 ;
                 crm:P3 "material" ;
                 rdfs:label ?materiau .

  ?termeTechnique a core:C53 ;
                  crm:P3 "technique" ;
                  rdfs:label ?technique .

  ?miseEnVente a core:C46 ;
                core:P5 ?ressourceVente .

  ?ressourceVente a crm:E7 ;
                  rdfs:label ?vente .

  ?texte a crm:E33 ;
         crm:P190 ?description .

  OPTIONAL { ?ressourceLot crm:P1 ?numero . }

  FILTER(LCASE(STR(?materiau)) = LCASE(STR(?materiauRecherche)))
  FILTER(LCASE(STR(?technique)) = LCASE(STR(?techniqueRecherche)))
}
ORDER BY ?vente ?lot`,
            },
        ],
    },
    // Mapping Multifaith London, 1689-c.1740
    {
        geovID: 15458106,
        geovName: "Mapping Multifaith London, 1689-c.1740",

        preferredClasses: ["c441", "c635"],

        featured: false,
        listed: true,

        teiURL: "",
        sparqlURL: "https://sparql.geovistory.org/api_v1_project_15458106",

        fullName: "Mapping Multifaith London, 1689-c.1740",
        shortName: "Mapping Multifaith London, 1689-c.1740",
        description: "Mapping different faith communities in 18th century London",

        hasPage: true,
        sparqlLinkEnabled: false,
        searchLinkEnabled: false,
        ontoExplorerLinkEnabled: false,
        sparklisLinkEnabled: false,
        teiLinkEnabled: false,

        headOgImage: "/socialimage/multifaith-london.jpg",
    },
    // HISB
    {
        geovID: 374840,
        geovName: "Historisch-Genealogisches Informationssystem Basel",

        preferredClasses: ["c21", "c61", "c68"],

        featured: false,
        listed: true,

        teiURL: "",
        sparqlURL: "https://sparql.geovistory.org/api_v1_project_374840",

        fullName: "Historisch-Genealogisches Informationssystem Basel",
        shortName: "Historisch-Genealogisches Informationssystem Basel",
        description: "Das HISB als Zugang zu den Basler Volkszählungen.",

        hasPage: true,
        sparqlLinkEnabled: true,
        searchLinkEnabled: true,
        ontoExplorerLinkEnabled: true,
        sparklisLinkEnabled: true,
        teiLinkEnabled: false,

        headOgImage: "/hisb-banner.jpg",
    },
];

export const projectParamsToNavbarProps = (params: ProjectParams): ProjectNavbarProps => ({
    projectId: params.geovID,
    title: params.shortName,
    teiLinkEnabled: params.teiLinkEnabled,
    sparqlLinkEnabled: params.sparqlLinkEnabled,
    ontoExplorerLinkEnabled: params.ontoExplorerLinkEnabled,
    searchLinkEnabled: params.searchLinkEnabled,
    sparklisLinkEnabled: params.sparklisLinkEnabled,
});