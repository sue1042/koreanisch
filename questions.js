// Jede Zeile: Lernziel, Aufgabe, Satz, vier Optionen, Index der Lösung, Erklärung.
const levels = ["A1","A2","B1","B2","C1"];
const blocks = [
[
["Hangul","Welche Silbe liest man «na»?","",["마","나","다","가"],1,"ㄴ steht für n, ㅏ für a."],
["Objektpartikel","Ergänze: Ich esse einen Apfel.","저는 사과(　) 먹어요.",["이","에","를","가"],2,"Nach einem Vokal steht die Objektpartikel 를."],
["Subjektpartikel","Ergänze die Subjektpartikel.","책(　) 있어요.",["이","를","가","에"],0,"책 endet auf einen Konsonanten: 이 markiert das Subjekt."],
["Höfliche Gegenwart","Welche höfliche Gegenwartsform gehört zu 가다?","",["갔어요","갈 거예요","가세요","가요"],3,"가다 wird in der 해요-Form zu 가요."],
["Ortsangabe","Ergänze: Ich lerne in der Schule.","학교(　) 공부해요.",["에","에서","에게","부터"],1,"에서 kennzeichnet den Ort einer Handlung."],
["Kopula","Ergänze: Ich bin Schüler/in.","저는 학생(　).",["이에요","예요","있어요","해요"],0,"Nach einem Konsonanten folgt 이에요."],
["Verneinung","Wie sagt man: Ich trinke keinen Kaffee?","",["커피를 마셔요.","커피를 마셨어요.","커피를 안 마셔요.","커피를 마실 거예요."],2,"안 vor dem Verb verneint die Handlung."],
["Zähleinheiten","Ergänze: drei Äpfel.","사과 세 (　)",["명","시","살","개"],3,"개 ist ein allgemeines Zählwort für Gegenstände."],
["Sino-koreanische Zahlen","Wie schreibt man die Zahl 25 (sino-koreanisch)?","",["이십오","오십이","스물둘","이십삼"],0,"이십 = 20, 오 = 5."],
["Fragewörter","Ergänze: Wo ist die Bibliothek?","도서관이 (　) 있어요?",["언제","누구","어디에","얼마"],2,"어디에 fragt nach dem Standort."]
],
[
["Vergangenheit","Ergänze: Gestern habe ich einen Film gesehen.","어제 영화를 (　).",["봐요","봤어요","볼 거예요","보고 싶어요"],1,"보다 → 봤어요 ist die höfliche Vergangenheit."],
["Zukunft","Ergänze: Morgen werde ich meine Freundin treffen.","내일 친구를 (　).",["만났어요","만나고 있어요","만날 거예요","만나 봤어요"],2,"-(으)ㄹ 거예요 drückt hier eine zukünftige Handlung aus."],
["Wunsch","Ergänze: Ich möchte Koreanisch lernen.","한국어를 (　).",["배우고 싶어요","배워야 해요","배울 수 없어요","배웠어요"],0,"-고 싶다 drückt einen Wunsch aus."],
["Fähigkeit","Ergänze: Ich kann schwimmen.","수영을 (　).",["해야 해요","하지 마세요","하고 싶어요","할 수 있어요"],3,"-(으)ㄹ 수 있다 bezeichnet eine Fähigkeit oder Möglichkeit."],
["Gleichzeitigkeit","Ergänze: Ich höre gerade Musik.","지금 음악을 (　).",["듣지 않아요","듣고 있어요","들었어요","들을 거예요"],1,"-고 있다 bezeichnet eine laufende Handlung."],
["Notwendigkeit","Ergänze: Ich muss früh aufstehen.","일찍 (　).",["일어나도 돼요","일어나지 마세요","일어나야 해요","일어났어요"],2,"-아/어야 하다 drückt eine Pflicht oder Notwendigkeit aus."],
["Vergleich","Ergänze: Der Zug ist schneller als der Bus.","기차가 버스(　) 빨라요.",["보다","하고","까지","에서"],0,"보다 markiert den Vergleichsmassstab."],
["Reihenfolge","Ergänze: Nach dem Abendessen lese ich ein Buch.","저녁을 먹은 (　) 책을 읽어요.",["동안","전에","때문에","후에"],3,"-(으)ㄴ 후에 bedeutet «nachdem»."],
["Erlaubnis","Was bedeutet 여기 앉아도 돼요?","",["Ich muss hier sitzen.","Darf ich hier sitzen?","Ich sitze nie hier.","Ich sass hier."],1,"-아/어도 되다 fragt nach oder erteilt Erlaubnis."],
["Honorativ","Welche Form passt höflich zum Subjekt 선생님?","선생님께서 교실에 (　).",["왔니","오냐","오셨어요","왔어"],2,"-시- ehrt das Subjekt: 오다 → 오셨어요."]
],
[
["Bedingung","Ergänze: Wenn morgen die Sonne scheint, gehe ich spazieren.","내일 날씨가 좋(　) 산책할 거예요.",["지만","는데","거나","으면"],3,"-(으)면 drückt eine Bedingung aus."],
["Begründung","Ergänze: Weil ich krank war, konnte ich nicht kommen.","아팠(　) 못 왔어요.",["기 때문에","더라도","으려고","는 대신에"],0,"-기 때문에 nennt einen Grund; die Vergangenheitsform ist 아팠기 때문에."],
["Absicht","Ergänze: Ich gehe zum Markt, um Gemüse zu kaufen.","채소를 사(　) 시장에 가요.",["거나","러","지만","면"],1,"-(으)러 가다 drückt den Zweck einer Bewegung aus."],
["Erfahrung","Ergänze: Ich war schon einmal in Korea.","한국에 가 본 (　) 있어요.",["수","편","적이","중"],2,"-(으)ㄴ 적이 있다 drückt eine Erfahrung aus."],
["Attributivform","Welche Form bedeutet «das Buch, das ich gestern gelesen habe»?","어제 (　) 책",["읽을","읽는","읽고","읽은"],3,"Bei Handlungsverben bezeichnet -(으)ㄴ eine abgeschlossene Handlung als Attribut."],
["Indirekte Frage","Ergänze: Ich weiss nicht, wann der Zug abfährt.","기차가 언제 출발하(　) 몰라요.",["는지","다고","려고","지만"],0,"-는지 leitet eine indirekte Frage ein."],
["Gewohnheit / Tendenz","Ergänze: Ich neige dazu, früh schlafen zu gehen.","저는 일찍 자는 (　)이에요.",["중","편","적","덕분"],1,"-는 편이다 beschreibt eine allgemeine Tendenz."],
["Gegensatz","Ergänze: Obwohl es teuer ist, möchte ich es kaufen.","비싸(　) 사고 싶어요.",["서","려고","지만","느라고"],2,"-지만 verbindet zwei gegensätzliche Aussagen."],
["Veränderung","Ergänze: Es wird allmählich wärmer.","날씨가 점점 따뜻해(　).",[" 봐요"," 주세요","도 돼요","져요"],3,"-아/어지다 beschreibt eine Zustandsveränderung: 따뜻해져요."],
["Beginn einer neuen Gewohnheit","Ergänze: Seit dem Umzug habe ich angefangen, regelmässig Sport zu treiben.","이사한 뒤부터 규칙적으로 운동하(　).",["게 됐어요","고 싶어요","지 마세요","면 안 돼요"],0,"-게 되다 beschreibt eine entstandene Situation oder Veränderung."]
],
[
["Indirekte Aussage","Ergänze: Min-su hat gesagt, dass er morgen kommt.","민수가 내일 온(　) 했어요.",["냐고","자고","다고","으라고"],2,"Bei einer indirekten Aussage steht hier -ㄴ다고: 온다고."],
["Indirekte Aufforderung","Ergänze: Die Lehrerin hat gesagt, wir sollen leise sein.","선생님이 조용히 하(　) 했어요.",["자고","라고","냐고","다고"],1,"-(으)라고 하다 gibt eine Aufforderung wieder."],
["Unbeabsichtigte Folge","Ergänze: Weil ich mit der Arbeit beschäftigt war, konnte ich nicht anrufen.","일하(　) 전화를 못 했어요.",["더라도","도록","듯이","느라고"],3,"-느라고 erklärt häufig eine negative Folge einer zeitaufwendigen Handlung desselben Subjekts."],
["Vermutung","Ergänze: Es scheint, dass es regnet (ich sehe nasse Schirme).","비가 오나 (　).",["봐요","말아요","돼요","싶어요"],0,"-나 보다 drückt eine Vermutung aufgrund von Anzeichen aus."],
["Konzession","Ergänze: Selbst wenn es teuer ist, werde ich es kaufen.","비싸(　) 살 거예요.",["느라고","더라도","려고","는 바람에"],1,"-더라도 bedeutet «selbst wenn»."],
["Bedauern / Rückblick","Ergänze: Hätte ich doch früher angefangen!","좀 더 일찍 시작할 (　) 그랬어요.",["수","때","걸","동안"],2,"-(으)ㄹ걸 그랬다 drückt Bedauern über eine vergangene Entscheidung aus."],
["Eigene Beobachtung","Welche Endung vermittelt ausdrücklich eine selbst gemachte Beobachtung? «Das Restaurant war wirklich gut.»","그 식당 음식이 정말 맛있(　).",["을까요","어야 해요","으면 좋겠어요","더라고요"],3,"-더라고요 berichtet von einer selbst erfahrenen oder beobachteten Tatsache."],
["Unverhofftes Ergebnis","Ergänze: Beim Lesen bin ich irgendwann eingeschlafen.","책을 읽(　) 잠이 들었어요.",["다가","자마자","더라도","려고"],0,"-다가 zeigt, dass eine laufende Handlung unterbrochen wird oder in eine andere übergeht."],
["Zweck / Zielzustand","Ergänze: Sprich bitte laut, damit alle dich hören können.","모두 들을 수 있(　) 크게 말해 주세요.",["느라고","도록","더라도","든지"],1,"-도록 drückt hier den angestrebten Zustand aus."],
["Rückblickende Begründung","Ergänze: Dank deiner Hilfe konnte ich die Arbeit beenden.","도와준 (　) 일을 끝낼 수 있었어요.",["탓에","바람에","덕분에","대신에"],2,"덕분에 kennzeichnet eine positiv bewertete Ursache."]
],
[
["Formelle Folgerung","Ergänze: In Anbetracht der ernsten Lage ist eine rasche Entscheidung nötig.","상황이 심각한 (　), 신속한 결정이 필요하다.",["만큼","척","채","김에"],0,"-(으)ㄴ 만큼 leitet eine Schlussfolgerung aus einem gegebenen Sachverhalt ab."],
["Unvermeidbarkeit","Ergänze: Da kein anderer Weg bleibt, müssen wir den Plan ändern.","다른 방법이 없으니 계획을 바꿀 (　) 없다.",["줄","뿐","수밖에","리"],2,"-(으)ㄹ 수밖에 없다 bedeutet, dass keine andere Möglichkeit bleibt."],
["Nachdrückliche Voraussetzung","Ergänze: Erst wenn man die Ursache kennt, kann man das Problem lösen.","원인을 알고(　) 문제를 해결할 수 있다.",["서도","서야","서는 안","자마자"],1,"-고서야 betont, dass etwas erst nach Erfüllung einer Voraussetzung möglich ist."],
["Kritische Feststellung","Ergänze: Er entschuldigt sich nicht, im Gegenteil, er beschuldigt mich.","사과하기는(　) 오히려 나를 탓한다.",["마련이고","십상이고","나름이고","커녕"],3,"-기는커녕 bedeutet «geschweige denn / im Gegenteil»."],
["Ständige Wiederholung","Ergänze: Wenn er nur zu Hause ankommt, schaut er sofort aufs Handy (jedes Mal).","집에 도착하기(　) 바로 휴대 전화를 본다.",["만 하면","는커녕","에 앞서","에 따라"],0,"-기만 하면 hebt eine wiederkehrende Bedingung hervor."],
["Formelle Einschränkung","Ergänze: Ungeachtet des Geschlechts kann jeder teilnehmen.","성별에 (　) 누구나 참여할 수 있다.",["비해","따라","관계없이","한해"],2,"-에 관계없이 bedeutet «unabhängig von»."],
["Vorbeugung","Ergänze: Ich habe mich beeilt, aus Sorge, zu spät zu kommen.","늦을(　) 서둘렀다.",["테니까","까 봐","뿐더러","지언정"],1,"-(으)ㄹ까 봐 bezeichnet die Sorge vor einer möglichen Entwicklung."],
["Formeller Gegensatz","Ergänze: Die Nachfrage nimmt zu, wohingegen das Angebot abnimmt.","수요가 증가하는 (　) 공급은 감소하고 있다.",["김에","대로","바람에","반면에"],3,"-는 반면에 stellt zwei gegensätzliche Sachverhalte gegenüber."],
["Idiomatische Bedeutung","Welche Bedeutung hat 발이 넓다 in Bezug auf eine Person?","그 사람은 발이 넓어요.",["Viele Kontakte haben","Sehr schnell laufen","Unentschlossen sein","Grosse Schuhe tragen"],0,"발이 넓다 bedeutet idiomatisch, viele Menschen zu kennen."],
["Gegenläufige Folge","Ergänze: Je mehr ich darüber nachdenke, desto komplizierter erscheint es.","생각하면 생각할(　) 더 복잡하게 느껴진다.",["뿐","대로","수록","지라도"],2,"-(으)ㄹ수록 drückt eine proportionale Veränderung aus."]
]
];
const questions = blocks.flatMap((block,i)=>block.map(([topic,prompt,sentence,options,correct,explanation],j)=>({id:i*10+j+1,level:levels[i],topic,prompt,sentence,options,correct,explanation})));
if(typeof module!=="undefined")module.exports={levels,questions};
